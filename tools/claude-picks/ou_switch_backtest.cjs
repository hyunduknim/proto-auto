// R1133 (owner 12/12 "핸디전환있는데 언오버전환도 만들어줘"): past test for the new 🔁 언오버 전환 tab in 오늘의 BEST.
// Same start as 🔁 핸디 전환: a side at 70%+ (Pinnacle, margin removed) whose 일반승 pays under 1.5 on Betman. Then pick 언더 or 오버
// (2.5 line) when its Betman odds sit in a range and its Pinnacle chance is high enough. Free football-data.co.uk soccer files
// (results, Pinnacle, market average); Betman prices simulated from the market average with a Betman-sized cut, as R1125 did.
// Soccer only, 2.5 line only. Read-only; prints one REPORT line. usage: node ou_switch_backtest.cjs [csv files...]
const fs = require('fs');
const LEAGUES = ['E0', 'E1', 'E2', 'E3', 'SP1', 'SP2', 'I1', 'I2', 'D1', 'D2', 'F1', 'F2', 'N1', 'P1', 'B1', 'T1', 'G1', 'SC0', 'SC1'];
const SEASONS = ['2122', '2223', '2324', '2425', '2526'];
const CUT = 0.86;
function csv(t) { const L = t.replace(/\r/g, '').replace(/^﻿/, '').split('\n').filter(Boolean); const h = L[0].split(','); return L.slice(1).map(r => { const c = r.split(','); const o = {}; h.forEach((k, i) => o[k] = c[i]); return o; }); }
const nv = o => { const q = o.map(x => 1 / x), S = q.reduce((a, b) => a + b, 0); return q.map(x => x / S); };
const bet = o => Math.floor((1 + (o - 1) * CUT) * 100) / 100;
function game(x) {
  const n = k => { const v = +x[k]; return v > 1 ? v : null; };
  const pH = n('PSH'), pD = n('PSD'), pA = n('PSA'), aH = n('AvgH') || n('BbAvH'), aD = n('AvgD') || n('BbAvD'), aA = n('AvgA') || n('BbAvA');
  const pO = n('P>2.5'), pU = n('P<2.5'), aO = n('Avg>2.5') || n('BbAv>2.5'), aU = n('Avg<2.5') || n('BbAv<2.5');
  const hg = +x.FTHG, ag = +x.FTAG; if (x.FTHG === '' || x.FTHG == null || !Number.isFinite(hg) || !Number.isFinite(ag)) return null;
  if (!(pH && pD && pA && aH && aD && aA && pO && pU && aO && aU)) return null;
  const P = nv([pH, pD, pA]), B = [bet(aH), bet(aD), bet(aA)];
  const fi = P[0] >= P[2] ? 0 : 2; // favourite side (승 or 패)
  const fav = { p: P[fi], o: B[fi], hit: fi === 0 ? hg > ag : ag > hg, home: fi === 0 };
  const Q = nv([pU, pO]);
  const ou = [{ l: '언더', o: bet(aU), p: Q[0], hit: hg + ag < 2.5 }, { l: '오버', o: bet(aO), p: Q[1], hit: hg + ag > 2.5 }];
  return { fav, ou, margin: fi === 0 ? hg - ag : ag - hg };
}
const T = () => ({ n: 0, hit: 0, ret: 0, odds: 0, p: 0 });
const add = (t, c) => { t.n++; t.odds += c.o; t.p += c.p; if (c.hit) { t.hit++; t.ret += c.o; } };
const fin = (t, g) => ({ n: t.n, perGame: g ? +(t.n / g).toFixed(3) : null, hit: t.n ? +(t.hit / t.n * 100).toFixed(1) : null, avgOdds: t.n ? +(t.odds / t.n).toFixed(2) : null, avgClaim: t.n ? +(t.p / t.n * 100).toFixed(1) : null, ret: t.n ? +(t.ret / t.n).toFixed(3) : null });
function pick(G, v) {
  const ok = G.ou.filter(c => (!v.side || c.l === v.side) && c.o >= Math.max(1.31, v.lo) && c.o <= v.hi && c.p >= v.p);
  return ok.sort((a, b) => b.p - a.p)[0] || null;
}
(async () => {
  const rows = [], files = process.argv.slice(2);
  if (files.length) for (const f of files) rows.push(...csv(fs.readFileSync(f, 'utf8')));
  else for (const s of SEASONS) for (const l of LEAGUES) { try { const r = await fetch('https://www.football-data.co.uk/mmz4281/' + s + '/' + l + '.csv'); if (!r.ok) continue; rows.push(...csv(await r.text())); } catch (_) {} }
  const all = rows.map(game).filter(Boolean);
  const S = all.filter(G => G.fav.p >= .7 && G.fav.o < 1.5); // the 핸디 전환 start
  const V = {};
  for (const side of ['', '언더', '오버']) for (const p of [.5, .52, .55, .58, .6]) for (const [lo, hi] of [[1.31, 2.3], [1.4, 2.3], [1.5, 2.3], [1.6, 2.3], [1.5, 2.0]]) V[(side || '둘다') + '_' + Math.round(p * 100) + '_' + lo + '-' + hi] = { side, p, lo, hi };
  const R = {}; for (const k in V) R[k] = T();
  const favT = T(), ovAll = T(), unAll = T(), bandO = {}, bandU = {};
  const cb = p => p < .5 ? '50미만' : p < .55 ? '50~54' : p < .6 ? '55~59' : p < .65 ? '60~64' : '65+';
  for (const G of S) {
    add(favT, G.fav); add(unAll, G.ou[0]); add(ovAll, G.ou[1]);
    add(bandO[cb(G.ou[1].p)] || (bandO[cb(G.ou[1].p)] = T()), G.ou[1]); add(bandU[cb(G.ou[0].p)] || (bandU[cb(G.ou[0].p)] = T()), G.ou[0]);
    for (const k in V) { const c = pick(G, V[k]); if (c) add(R[k], c); }
  }
  const g = S.length, F = o => Object.fromEntries(Object.entries(o).map(([k, t]) => [k, fin(t, g)]));
  console.log('REPORT ' + JSON.stringify({ games: all.length, strongFavGames: g, favML: fin(favT, g), under25: fin(unAll, g), over25: fin(ovAll, g), overByChance: F(bandO), underByChance: F(bandU), variants: F(R) }));
})();
