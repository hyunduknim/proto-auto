// R1136 (owner 12/13 "핸디전환을 마핸뿐만 아니라 플핸도 추가 1.31배이상이면 플핸추가 · 언오버전환도 배당좋으면 추가"):
// past test for the two 🔁 전환 tabs in 오늘의 BEST. Start = a side at 70%+ (Pinnacle, margin removed) whose 일반승 pays under 1.5.
// 플핸: Betman soccer handicap is 3-way with whole-goal lines (favourite -1 or -2). The other team's +k 승 wins when the favourite's
// winning margin is under k. Chance from a score model fitted to Pinnacle 일반승 + 언오버 2.5 (as the site does when no overseas
// price for that line). Betman price simulated with a Betman-sized cut. 언오버: 2.5 line, Pinnacle chance, Betman from market average.
// Soccer only. Read-only; prints one REPORT line. usage: node switch_plus_backtest.cjs [csv files...]
const fs = require('fs');
const LEAGUES = ['E0', 'E1', 'E2', 'E3', 'SP1', 'SP2', 'I1', 'I2', 'D1', 'D2', 'F1', 'F2', 'N1', 'P1', 'B1', 'T1', 'G1', 'SC0', 'SC1'];
const SEASONS = ['2122', '2223', '2324', '2425', '2526'];
const CUT = 0.86;
function csv(t) { const L = t.replace(/\r/g, '').replace(/^﻿/, '').split('\n').filter(Boolean); const h = L[0].split(','); return L.slice(1).map(r => { const c = r.split(','); const o = {}; h.forEach((k, i) => o[k] = c[i]); return o; }); }
const nv = o => { const q = o.map(x => 1 / x), S = q.reduce((a, b) => a + b, 0); return q.map(x => x / S); };
const bet = o => Math.floor((1 + (o - 1) * CUT) * 100) / 100;
const pois = (l, k) => { let p = Math.exp(-l); for (let i = 1; i <= k; i++) p *= l / i; return p; };
function grid(lh, la) { const N = 10, g = []; let t = 0; for (let i = 0; i <= N; i++) { g[i] = []; for (let j = 0; j <= N; j++) { let v = pois(lh, i) * pois(la, j); const r = -.075; if (i === 0 && j === 0) v *= 1 - lh * la * r; else if (i === 0 && j === 1) v *= 1 + lh * r; else if (i === 1 && j === 0) v *= 1 + la * r; else if (i === 1 && j === 1) v *= 1 - r; g[i][j] = v; t += v; } } for (const row of g) for (let j = 0; j < row.length; j++) row[j] /= t; return g; }
function fit(P, ov) { let best = null; const tryAt = (lh, la) => { if (lh <= .05 || la <= .05) return; const g = grid(lh, la); let h = 0, d = 0, a = 0, o = 0; for (let i = 0; i < g.length; i++) for (let j = 0; j < g.length; j++) { const v = g[i][j]; if (i > j) h += v; else if (i === j) d += v; else a += v; if (i + j > 2.5) o += v; } const e = (h - P[0]) ** 2 + (d - P[1]) ** 2 + (a - P[2]) ** 2 + (o - ov) ** 2; if (!best || e < best.e) best = { e, g, lh, la }; };
  for (let lh = .2; lh <= 4.5; lh += .1) for (let la = .1; la <= 3.5; la += .1) tryAt(lh, la);
  const b0 = best; for (let dh = -.1; dh <= .1; dh += .02) for (let da = -.1; da <= .1; da += .02) tryAt(b0.lh + dh, b0.la + da); return best.g; }
function game(x) {
  const n = k => { const v = +x[k]; return v > 1 ? v : null; };
  const pH = n('PSH'), pD = n('PSD'), pA = n('PSA'), aH = n('AvgH') || n('BbAvH'), aD = n('AvgD') || n('BbAvD'), aA = n('AvgA') || n('BbAvA');
  const pO = n('P>2.5'), pU = n('P<2.5'), aO = n('Avg>2.5') || n('BbAv>2.5'), aU = n('Avg<2.5') || n('BbAv<2.5');
  const hg = +x.FTHG, ag = +x.FTAG; if (x.FTHG === '' || x.FTHG == null || !Number.isFinite(hg) || !Number.isFinite(ag)) return null;
  if (!(pH && pD && pA && aH && aD && aA && pO && pU && aO && aU)) return null;
  const P = nv([pH, pD, pA]), B = [bet(aH), bet(aD), bet(aA)];
  const fi = P[0] >= P[2] ? 0 : 2;
  const fav = { p: P[fi], o: B[fi], hit: fi === 0 ? hg > ag : ag > hg };
  const Q = nv([pU, pO]);
  const ou = [{ l: '언더', o: bet(aU), p: Q[0], hit: hg + ag < 2.5 }, { l: '오버', o: bet(aO), p: Q[1], hit: hg + ag > 2.5 }];
  return { P, fi, fav, ou, ov: Q[1], margin: fi === 0 ? hg - ag : ag - hg };
}
function handi(G) { // favourite -k: 승 margin>k · 무 margin=k · 패(=other team +k 승) margin<k
  const g = fit(G.P, G.ov), M = {}; for (let i = 0; i < g.length; i++) for (let j = 0; j < g.length; j++) { const m = G.fi === 0 ? i - j : j - i; M[m] = (M[m] || 0) + g[i][j]; }
  const out = [];
  for (const k of [1, 2]) { let w = 0, d = 0, l = 0; for (const m in M) { const v = M[m]; if (+m > k) w += v; else if (+m === k) d += v; else l += v; }
    const odd = p => bet(1 + (0.95 / p - 1));
    out.push({ k, minus: { p: w, o: odd(w), hit: G.margin > k }, plus: { p: l, o: odd(l), hit: G.margin < k } }); }
  return out;
}
const T = () => ({ n: 0, hit: 0, ret: 0, odds: 0, p: 0 });
const add = (t, c) => { t.n++; t.odds += c.o; t.p += c.p; if (c.hit) { t.hit++; t.ret += c.o; } };
const fin = (t, g) => ({ n: t.n, perGame: g ? +(t.n / g).toFixed(3) : null, hit: t.n ? +(t.hit / t.n * 100).toFixed(1) : null, avgOdds: t.n ? +(t.odds / t.n).toFixed(2) : null, avgClaim: t.n ? +(t.p / t.n * 100).toFixed(1) : null, ret: t.n ? +(t.ret / t.n).toFixed(3) : null });
(async () => {
  const rows = [], files = process.argv.slice(2);
  if (files.length) for (const f of files) rows.push(...csv(fs.readFileSync(f, 'utf8')));
  else for (const s of SEASONS) for (const l of LEAGUES) { try { const r = await fetch('https://www.football-data.co.uk/mmz4281/' + s + '/' + l + '.csv'); if (!r.ok) continue; rows.push(...csv(await r.text())); } catch (_) {} }
  const all = rows.map(game).filter(Boolean);
  const S = all.filter(G => G.fav.p >= .7 && G.fav.o < 1.5);
  const H = {}, O = {}, g = S.length;
  const hv = {}; for (const p of [.4, .45, .5, .55, .6, .65]) for (const hi of [9, 3, 2.3]) hv['플핸_' + Math.round(p * 100) + '_1.31-' + hi] = { p, hi };
  hv['마핸_지금_50_1.6-2.3'] = { minus: true };
  for (const k in hv) H[k] = T();
  const lines = { k1plus: T(), k2plus: T(), k1minus: T(), k2minus: T() };
  const ov = {
    '지금_60_1.4_2.3': c => c.o >= 1.4 && c.o <= 2.3 && c.p >= .6,
    '넓게_60_1.4_3': c => c.o >= 1.4 && c.o <= 3 && c.p >= .6,
    '배당좋음_55_1.6_3': c => c.o >= 1.6 && c.o <= 3 && c.p >= .55,
    '배당좋음_52_1.7_3': c => c.o >= 1.7 && c.o <= 3 && c.p >= .52,
    '배당좋음_기대값1_1.6': c => c.o >= 1.6 && c.o * c.p >= 1 && c.p >= .5,
    '배당좋음_57_1.55_3': c => c.o >= 1.55 && c.o <= 3 && c.p >= .57,
    '합침_지금또는_55_1.6': c => (c.o >= 1.4 && c.o <= 2.3 && c.p >= .6) || (c.o >= 1.6 && c.o <= 3 && c.p >= .55),
  };
  for (const k in ov) O[k] = T();
  for (const G of S) {
    const L = handi(G);
    for (const x of L) { add(lines['k' + x.k + 'plus'], x.plus); add(lines['k' + x.k + 'minus'], x.minus); }
    for (const key in hv) { const v = hv[key]; let c = null;
      if (v.minus) c = L.map(x => x.minus).filter(c => c.o >= 1.6 && c.o <= 2.3 && c.p >= .5).sort((a, b) => b.p - a.p)[0];
      else c = L.map(x => x.plus).filter(c => c.o >= 1.31 && c.o <= v.hi && c.p >= v.p).sort((a, b) => b.p - a.p)[0];
      if (c) add(H[key], c); }
    for (const key in ov) { const c = G.ou.filter(ov[key]).sort((a, b) => b.p - a.p)[0]; if (c) add(O[key], c); }
  }
  const F = o => Object.fromEntries(Object.entries(o).map(([k, t]) => [k, fin(t, g)]));
  console.log('REPORT ' + JSON.stringify({ games: all.length, strongFavGames: g, linesAll: F(lines), handi: F(H), ou: F(O) }));
})();
