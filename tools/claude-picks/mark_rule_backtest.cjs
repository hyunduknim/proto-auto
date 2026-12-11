// R1125 (owner 12/11 "자동마킹도 적중률 믿고 새로운 계산법 만들어봐서 잘 맞추는방법으로"): compares the site's current auto-mark rule
// (R771: best chance per game, odds 1.31+, chance 58%+, never 무) with the new 확률합의 auto-mark rule on free historical soccer data
// (football-data.co.uk: results, Pinnacle prices and the market average, same files R992/R1116 use). Betman prices are simulated from
// the market average with a Betman-sized cut. Soccer only, 일반승 and 2.5 언오버 only (no handicap in the files). Read-only; prints one
// REPORT line. usage: node mark_rule_backtest.cjs [csv files...]
const fs = require('fs');
const LEAGUES = ['E0', 'E1', 'E2', 'E3', 'SP1', 'SP2', 'I1', 'I2', 'D1', 'D2', 'F1', 'F2', 'N1', 'P1', 'B1', 'T1', 'G1', 'SC0', 'SC1'];
const SEASONS = ['2122', '2223', '2324', '2425', '2526'];
const CUT = 0.86;
function csv(t) { const L = t.replace(/\r/g, '').replace(/^﻿/, '').split('\n').filter(Boolean); const h = L[0].split(','); return L.slice(1).map(r => { const c = r.split(','); const o = {}; h.forEach((k, i) => o[k] = c[i]); return o; }); }
const prop = o => { const q = o.map(x => 1 / x), S = q.reduce((a, b) => a + b, 0); return q.map(x => x / S); };
const pow = o => { const q = o.map(x => 1 / x); let lo = .5, hi = 4; for (let i = 0; i < 60; i++) { const k = (lo + hi) / 2, s = q.reduce((a, x) => a + Math.pow(x, k), 0); if (s > 1) lo = k; else hi = k; } const k = (lo + hi) / 2, p = q.map(x => Math.pow(x, k)), S = p.reduce((a, b) => a + b, 0); return p.map(x => x / S); };
const bet = o => Math.floor((1 + (o - 1) * CUT) * 100) / 100;
function game(x) {
  const n = k => { const v = +x[k]; return v > 1 ? v : null; };
  const pH = n('PSH'), pD = n('PSD'), pA = n('PSA'), aH = n('AvgH') || n('BbAvH'), aD = n('AvgD') || n('BbAvD'), aA = n('AvgA') || n('BbAvA');
  const pO = n('P>2.5'), pU = n('P<2.5'), aO = n('Avg>2.5') || n('BbAv>2.5'), aU = n('Avg<2.5') || n('BbAv<2.5');
  const hg = +x.FTHG, ag = +x.FTAG; if (!Number.isFinite(hg) || !Number.isFinite(ag) || x.FTHG === '') return null;
  const C = [];
  if (pH && pD && pA && aH && aD && aA) {
    const B = [bet(aH), bet(aD), bet(aA)], pp = prop([pH, pD, pA]), pw = pow([pH, pD, pA]), bw = pow(B), win = [hg > ag, hg === ag, hg < ag];
    ['승', '무', '패'].forEach((l, i) => C.push({ f: 'ML', l, o: B[i], pp: pp[i], pw: pw[i], bw: bw[i], btop: bw[i] === Math.max(bw[0], bw[2]) && bw[i] > bw[1], hit: win[i] }));
  }
  if (pO && pU && aO && aU) {
    const B = [bet(aU), bet(aO)], pp = prop([pU, pO]), pw = pow([pU, pO]), bw = pow(B), win = [hg + ag < 2.5, hg + ag > 2.5];
    ['언더', '오버'].forEach((l, i) => C.push({ f: 'OU', l, o: B[i], pp: pp[i], pw: pw[i], bw: bw[i], btop: bw[i] >= .5, hit: win[i] }));
  }
  return C.length ? C : null;
}
// old = the site's R771 rule: chance = Pinnacle no-vig, best chance per game, odds 1.31+, chance 58%+, never 무
function oldPick(C, o = {}) {
  const P = o.prop ? 'pp' : 'pw';
  const ok = C.filter(c => c.l !== '무' && c.o >= 1.31).map(c => ({ ...c, p: c[P] })).filter(c => c.p >= .58);
  return ok.sort((a, b) => b.p - a.p)[0] || null;
}
// new = 확률합의 auto-mark: chance = Pinnacle 70% + Betman 30% (power no-vig), Betman must favour the same side,
// odds 1.31+ (kept), 일반승 needs 62%+ (draw risk), 언오버 needs 60%+, best chance per game
const NEW = { wPin: .7, minO: 1.31, ml: .62, ou: .60 };
function newPick(C, opt = NEW) {
  const ok = C.filter(c => c.l !== '무' && c.o >= opt.minO && (!opt.maxMlO || c.f !== 'ML' || c.o < opt.maxMlO)).map(c => ({ ...c, p: opt.wPin * c.pw + (1 - opt.wPin) * c.bw }))
    .filter(c => (opt.noAgree || c.btop) && c.p >= (c.f === 'ML' ? opt.ml : opt.ou) && !(opt.noML && c.f === 'ML'));
  return ok.sort((a, b) => b.p - a.p || b.o - a.o)[0] || null;
}
const T = () => ({ n: 0, hit: 0, ret: 0, odds: 0, p: 0 });
const add = (t, c) => { t.n++; t.odds += c.o; t.p += c.p; if (c.hit) { t.hit++; t.ret += c.o; } };
const fin = (t, g) => ({ n: t.n, perGame: +(t.n / g).toFixed(3), hit: t.n ? +(t.hit / t.n * 100).toFixed(1) : null, avgOdds: t.n ? +(t.odds / t.n).toFixed(2) : null, avgClaim: t.n ? +(t.p / t.n * 100).toFixed(1) : null, ret: t.n ? +(t.ret / t.n).toFixed(3) : null });
const band = o => o < 1.4 ? '1.31~1.39' : o < 1.5 ? '1.40~1.49' : o < 1.7 ? '1.50~1.69' : '1.70+';
(async () => {
  const rows = [], files = process.argv.slice(2);
  if (files.length) for (const f of files) rows.push(...csv(fs.readFileSync(f, 'utf8')));
  else for (const s of SEASONS) for (const l of LEAGUES) { try { const r = await fetch('https://www.football-data.co.uk/mmz4281/' + s + '/' + l + '.csv'); if (!r.ok) continue; rows.push(...csv(await r.text())); } catch (_) {} }
  const G = rows.map(game).filter(Boolean), g = G.length;
  const V = { new: NEW, ml60: { ...NEW, ml: .60 }, ml64: { ...NEW, ml: .64 }, ou58: { ...NEW, ou: .58 }, ou62: { ...NEW, ou: .62 }, noAgree: { ...NEW, noAgree: 1 }, pinOnly: { ...NEW, wPin: 1 }, mlUnder140: { ...NEW, maxMlO: 1.4 }, noML: { ...NEW, noML: 1 } };
  const R = { old: T(), oldProp: T(), oldFam: {}, oldBand: {}, oldClaim: {}, v: {}, newFam: {}, newBand: {}, newClaim: {} };
  for (const k in V) R.v[k] = T();
  const cb = p => p < .62 ? '58~61' : p < .67 ? '62~66' : '67+';
  for (const C of G) {
    const o = oldPick(C); if (o) { add(R.old, o); add(R.oldFam[o.f] || (R.oldFam[o.f] = T()), o); add(R.oldBand[band(o.o)] || (R.oldBand[band(o.o)] = T()), o); if (o.f === 'ML') add(R.oldClaim[cb(o.p)] || (R.oldClaim[cb(o.p)] = T()), o); }
    const op = oldPick(C, { prop: 1 }); if (op) add(R.oldProp, op);
    for (const k in V) { const x = newPick(C, V[k]); if (!x) continue; add(R.v[k], x); if (k === 'new') { add(R.newFam[x.f] || (R.newFam[x.f] = T()), x); add(R.newBand[band(x.o)] || (R.newBand[band(x.o)] = T()), x); if (x.f === 'ML') add(R.newClaim[cb(x.p)] || (R.newClaim[cb(x.p)] = T()), x); } }
  }
  const F = o => Object.fromEntries(Object.entries(o).map(([k, t]) => [k, fin(t, g)]));
  console.log('REPORT ' + JSON.stringify({ games: g, old: fin(R.old, g), oldProp: fin(R.oldProp, g), oldFam: F(R.oldFam), oldBand: F(R.oldBand), oldMlClaim: F(R.oldClaim), variants: F(R.v), newFam: F(R.newFam), newBand: F(R.newBand), newMlClaim: F(R.newClaim) }));
})();
