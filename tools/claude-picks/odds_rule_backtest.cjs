// R1116 (owner 12/11 16:04 "배당전문가 방식 저거 믿을수있는지? 조건도 너무 까다롭다 새로 다른방식으로 적중률높은 계산추천방식으로"):
// compares the 배당분석 card's old 배당전문가 pick (R1086 추천 + R1104 판정) with the new 🎯 확률합의 pick on free historical soccer data
// (football-data.co.uk: results, Pinnacle prices and the market average, the same files R992 uses). Betman's prices are simulated
// from the market average with a Betman-sized cut. Read-only; prints one REPORT line. usage: node odds_rule_backtest.cjs [csv files...]
const fs = require('fs');
const LEAGUES = ['E0', 'E1', 'E2', 'E3', 'SP1', 'SP2', 'I1', 'I2', 'D1', 'D2', 'F1', 'F2', 'N1', 'P1', 'B1', 'T1', 'G1', 'SC0', 'SC1'];
const SEASONS = ['2122', '2223', '2324', '2425', '2526'];
const CUT = 0.86; // Betman pays about 1 + (fair-ish price - 1) × 0.86 (same Betman-like cut R992 used: ~15% margin)
function csv(t) { const L = t.replace(/\r/g, '').replace(/^﻿/, '').split('\n').filter(Boolean); const h = L[0].split(','); return L.slice(1).map(r => { const c = r.split(','); const o = {}; h.forEach((k, i) => o[k] = c[i]); return o; }); }
const prop = o => { const q = o.map(x => 1 / x), S = q.reduce((a, b) => a + b, 0); return q.map(x => x / S); };
const pow = o => { const q = o.map(x => 1 / x); let lo = .5, hi = 4; for (let i = 0; i < 60; i++) { const k = (lo + hi) / 2, s = q.reduce((a, x) => a + Math.pow(x, k), 0); if (s > 1) lo = k; else hi = k; } const k = (lo + hi) / 2, p = q.map(x => Math.pow(x, k)), S = p.reduce((a, b) => a + b, 0); return p.map(x => x / S); };
const bet = o => Math.floor((1 + (o - 1) * CUT) * 100) / 100;

// one game → list of Betman choices with every number both methods need
function game(x) {
  const n = k => { const v = +x[k]; return v > 1 ? v : null; };
  const pH = n('PSH'), pD = n('PSD'), pA = n('PSA'), aH = n('AvgH') || n('BbAvH'), aD = n('AvgD') || n('BbAvD'), aA = n('AvgA') || n('BbAvA');
  const pO = n('P>2.5'), pU = n('P<2.5'), aO = n('Avg>2.5') || n('BbAv>2.5'), aU = n('Avg<2.5') || n('BbAv<2.5');
  const hg = +x.FTHG, ag = +x.FTAG; if (!Number.isFinite(hg) || !Number.isFinite(ag) || x.FTHG === '') return null;
  const C = [];
  if (pH && pD && pA && aH && aD && aA) {
    const B = [bet(aH), bet(aD), bet(aA)], pp = prop([pH, pD, pA]), pw = pow([pH, pD, pA]), ap = prop([aH, aD, aA]), aw = pow([aH, aD, aA]), bw = pow(B);
    const win = [hg > ag, hg === ag, hg < ag];
    ['승', '무', '패'].forEach((l, i) => C.push({ f: 'ML', l, o: B[i], pp: pp[i], pw: pw[i], ap: ap[i], aw: aw[i], bw: bw[i], btop: bw[i] === Math.max(...bw), hit: win[i], dr: pp[1] }));
  }
  if (pO && pU && aO && aU) {
    const B = [bet(aU), bet(aO)], pp = prop([pU, pO]), pw = pow([pU, pO]), ap = prop([aU, aO]), aw = pow([aU, aO]), bw = pow(B), win = [hg + ag < 2.5, hg + ag > 2.5];
    ['언더', '오버'].forEach((l, i) => C.push({ f: 'OU', l, o: B[i], pp: pp[i], pw: pw[i], ap: ap[i], aw: aw[i], bw: bw[i], btop: bw[i] >= .5, hit: win[i] }));
  }
  return C.length ? C : null;
}

// old: R1086 추천 (odds 1.31+, chance 45%+, best chance + half the price gap) and the R1104 판정 from the signals the data has
function oldPick(C) {
  const ok = C.filter(c => c.l !== '무' && c.o >= 1.31 && c.pp >= .45);
  const rec = ok.slice().sort((a, b) => (b.pp + .5 * (b.o * b.pp - 1)) - (a.pp + .5 * (a.o * a.pp - 1)))[0];
  if (!rec) return null;
  let pos = 0, neg = 0; const f = rec.pp, v = rec.o * f - 1;
  if (f >= .62) pos++; else if (f < .55) neg++;
  const d = rec.pp - rec.ap; if (d >= .02) pos++; else if (d <= -.02) neg++;
  if (v >= -.06) pos++; else if (v < -.14) neg++;
  if (rec.f === 'ML' && rec.dr >= .26) neg++;
  const fr = Math.round(f * 100) / 100, ev = fr * rec.o;
  const verdict = fr >= .6 && ev >= .88 && neg <= 1 ? 'g' : fr >= .52 && ev >= .86 && neg <= 2 ? 'y' : 'r';
  return { c: rec, verdict };
}
// new 🎯 확률합의: chance = Pinnacle 70% + overseas average 30% (power method), Betman must favour the same side,
// odds 1.40~2.20, chance 56%+ (soccer 일반승 60%+ because of the draw), one pick per game: the highest chance
const NEW = { wPin: .7, minO: 1.4, maxO: 2.2, minP: .56, mlMin: .60, strong: .62 };
function newPick(C, opt = NEW) {
  const ok = C.filter(c => c.l !== '무' && c.o >= opt.minO && c.o <= opt.maxO).map(c => ({ ...c, p: opt.wPin * c.pw + (1 - opt.wPin) * c.aw }))
    .filter(c => (opt.noAgree || c.btop) && c.p >= (c.f === 'ML' ? opt.mlMin : opt.minP));
  const best = ok.sort((a, b) => b.p - a.p || b.o - a.o)[0];
  return best ? { c: best, verdict: best.p >= opt.strong ? 'g' : 'y' } : null;
}
const T = () => ({ n: 0, hit: 0, ret: 0, odds: 0, p: 0 });
const add = (t, c, p) => { t.n++; t.odds += c.o; t.p += p; if (c.hit) { t.hit++; t.ret += c.o; } };
const fin = (t, games) => ({ n: t.n, perGame: +(t.n / games).toFixed(3), hit: t.n ? +(t.hit / t.n * 100).toFixed(1) : null, avgOdds: t.n ? +(t.odds / t.n).toFixed(2) : null, avgClaim: t.n ? +(t.p / t.n * 100).toFixed(1) : null, ret: t.n ? +(t.ret / t.n).toFixed(3) : null });

(async () => {
  const rows = [];
  const files = process.argv.slice(2);
  if (files.length) for (const f of files) rows.push(...csv(fs.readFileSync(f, 'utf8')));
  else for (const s of SEASONS) for (const l of LEAGUES) {
    try { const r = await fetch('https://www.football-data.co.uk/mmz4281/' + s + '/' + l + '.csv'); if (!r.ok) continue; rows.push(...csv(await r.text())); } catch (_) {}
  }
  const G = rows.map(game).filter(Boolean);
  const R = { old: { all: T(), g: T(), gy: T(), y: T() }, nw: { all: T(), g: T(), y: T() }, variants: {} };
  const V = {
    'p55': { ...NEW, minP: .55, mlMin: .58 }, 'p52': { ...NEW, minP: .52, mlMin: .55 }, 'p58': { ...NEW, minP: .58, mlMin: .60 }, 'p60': { ...NEW, minP: .60, mlMin: .60 },
    'noAgree': { ...NEW, noAgree: 1 }, 'pinOnly': { ...NEW, wPin: 1 }, 'min131': { ...NEW, minO: 1.31 }, 'max250': { ...NEW, maxO: 2.5 }
  };
  for (const k in V) R.variants[k] = T();
  const byOddsNew = {}, byOddsOld = {}, band = o => o < 1.5 ? '1.40~1.49' : o < 1.7 ? '1.50~1.69' : o < 1.9 ? '1.70~1.89' : '1.90+';
  for (const C of G) {
    const o = oldPick(C);
    if (o) { add(R.old.all, o.c, o.c.pp); if (o.verdict === 'g') add(R.old.g, o.c, o.c.pp); if (o.verdict === 'y') add(R.old.y, o.c, o.c.pp); if (o.verdict !== 'r') { add(R.old.gy, o.c, o.c.pp); const b = o.c.o < 1.4 ? '1.31~1.39' : band(o.c.o); add(byOddsOld[b] || (byOddsOld[b] = T()), o.c, o.c.pp); } }
    const nw = newPick(C);
    if (nw) { add(R.nw.all, nw.c, nw.c.p); if (nw.verdict === 'g') add(R.nw.g, nw.c, nw.c.p); else add(R.nw.y, nw.c, nw.c.p); const b = band(nw.c.o); add(byOddsNew[b] || (byOddsNew[b] = T()), nw.c, nw.c.p); }
    for (const k in V) { const x = newPick(C, V[k]); if (x) add(R.variants[k], x.c, x.c.p); }
  }
  const g = G.length, out = { games: g, cut: CUT, old: {}, new: {}, variants: {}, oldByOdds: {}, newByOdds: {} };
  out.old = { 추천전체: fin(R.old.all, g), 초록: fin(R.old.g, g), 노랑: fin(R.old.y, g), 초록노랑: fin(R.old.gy, g) };
  out.new = { 전체: fin(R.nw.all, g), 강력: fin(R.nw.g, g), 추천: fin(R.nw.y, g) };
  for (const k in V) out.variants[k] = fin(R.variants[k], g);
  for (const k in byOddsOld) out.oldByOdds[k] = fin(byOddsOld[k], g);
  for (const k in byOddsNew) out.newByOdds[k] = fin(byOddsNew[k], g);
  console.log('REPORT ' + JSON.stringify(out));
})();
