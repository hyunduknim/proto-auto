// Shin check (owner 12/21 09:58 "깃허브에 shin 뭐라고 하는 소스있는데 그거 어때?" → "진행"): read-only test.
// Turns the same odds into chances three ways — plain share (1/odds), power (what the site uses since R1011) and Shin
// (mberk/shin method) — then applies the site's pick bars and compares how many picks each way makes and how many hit.
// Data: free football-data.co.uk files (results + Pinnacle prices + market average), same files R992/R1125 use.
// Betman prices are simulated from the market average with a Betman-sized cut (as in mark_rule_backtest.cjs).
// Prints one REPORT line; writes nothing. usage: node shin_backtest.cjs [csv files...]
const fs = require('fs');
const LEAGUES = ['E0', 'E1', 'E2', 'E3', 'SP1', 'SP2', 'I1', 'I2', 'D1', 'D2', 'F1', 'F2', 'N1', 'P1', 'B1', 'T1', 'G1', 'SC0', 'SC1'];
const SEASONS = ['2122', '2223', '2324', '2425', '2526'];
const BIG = new Set(['E0', 'SP1', 'I1', 'D1', 'F1']);
const CUT = 0.86;
function csv(t) { const L = t.replace(/\r/g, '').replace(/^\uFEFF/, '').split('\n').filter(Boolean); const h = L[0].split(','); return L.slice(1).map(r => { const c = r.split(','); const o = {}; h.forEach((k, i) => o[k] = c[i]); return o; }); }
const inv = o => o.map(x => 1 / x);
const M = {
  plain: o => { const v = inv(o), S = v.reduce((a, b) => a + b, 0); return v.map(x => x / S); },
  power: o => { const v = inv(o); let lo = .5, hi = 6; for (let i = 0; i < 60; i++) { const k = (lo + hi) / 2, s = v.reduce((a, x) => a + Math.pow(x, k), 0); if (s > 1) lo = k; else hi = k; } const k = (lo + hi) / 2, p = v.map(x => Math.pow(x, k)), S = p.reduce((a, b) => a + b, 0); return p.map(x => x / S); },
  shin: o => { const v = inv(o), B = v.reduce((a, b) => a + b, 0); const P = z => v.map(x => (Math.sqrt(z * z + 4 * (1 - z) * x * x / B) - z) / (2 * (1 - z))); let lo = 0, hi = .99; for (let i = 0; i < 80; i++) { const z = (lo + hi) / 2, s = P(z).reduce((a, b) => a + b, 0); if (s > 1) lo = z; else hi = z; } const p = P((lo + hi) / 2).map(x => Math.max(1e-4, x)), S = p.reduce((a, b) => a + b, 0); return p.map(x => x / S); },
};
const NAMES = Object.keys(M);
const bet = o => Math.floor((1 + (o - 1) * CUT) * 100) / 100;
// one game -> options {f:'일반승'|'언더'|'오버'|'핸디', o: Betman price, pin:{plain,power,shin}, bm:{...}, hit, top:{...}}
function game(x) {
  const n = k => { const v = +x[k]; return v > 1 ? v : null; };
  const hg = +x.FTHG, ag = +x.FTAG; if (x.FTHG === '' || x.FTHG == null || !Number.isFinite(hg) || !Number.isFinite(ag)) return null;
  const C = [];
  const pushMk = (f, labels, pin, avg, wins, extra = {}) => {
    const B = avg.map(bet), P = {}, BM = {};
    for (const k of NAMES) { P[k] = M[k](pin); BM[k] = M[k](B); }
    labels.forEach((l, i) => C.push({ f: f(l), l, o: B[i], pin: Object.fromEntries(NAMES.map(k => [k, P[k][i]])), bm: Object.fromEntries(NAMES.map(k => [k, BM[k][i]])), btop: Object.fromEntries(NAMES.map(k => [k, BM[k][i] === Math.max(...BM[k].filter((_, j) => labels[j] !== '무'))])), hit: wins[i], ...extra }));
  };
  const pH = n('PSH'), pD = n('PSD'), pA = n('PSA'), aH = n('AvgH') || n('BbAvH'), aD = n('AvgD') || n('BbAvD'), aA = n('AvgA') || n('BbAvA');
  if (pH && pD && pA && aH && aD && aA) pushMk(l => l === '무' ? '무' : '일반승', ['승', '무', '패'], [pH, pD, pA], [aH, aD, aA], [hg > ag, hg === ag, hg < ag]);
  const pO = n('P>2.5'), pU = n('P<2.5'), aO = n('Avg>2.5') || n('BbAv>2.5'), aU = n('Avg<2.5') || n('BbAv<2.5');
  if (pO && pU && aO && aU) pushMk(l => l, ['언더', '오버'], [pU, pO], [aU, aO], [hg + ag < 2.5, hg + ag > 2.5]);
  const line = x.AHh !== '' && x.AHh != null ? +x.AHh : NaN, pAH = n('PAHH'), pAA = n('PAHA'), aAH = n('AvgAHH') || n('BbAvAHH'), aAA = n('AvgAHA') || n('BbAvAHA');
  if (Number.isFinite(line) && Math.abs(Math.abs(line % 1) - .5) < 1e-9 && pAH && pAA && aAH && aAA) { const d = hg - ag + line; pushMk(() => '핸디', ['홈핸디', '원정핸디'], [pAH, pAA], [aAH, aAA], [d > 0, d < 0]); }
  return C.length ? { C, big: BIG.has(x._l) } : null;
}
const T = () => ({ n: 0, hit: 0, ret: 0, odds: 0 });
const add = (t, c) => { t.n++; t.odds += c.o; if (c.hit) { t.hit++; t.ret += c.o; } };
const fin = t => ({ n: t.n, hit: t.n ? +(t.hit / t.n * 100).toFixed(1) : null, avgOdds: t.n ? +(t.odds / t.n).toFixed(2) : null, roi: t.n ? +((t.ret - t.n) / t.n * 100).toFixed(1) : null });
// A) 자동마킹-like rule (R1125): chance = 70% Pinnacle + 30% Betman, Betman must favour the same side, odds 1.31+, never 무,
//    일반승 62%, 언더·오버·핸디 60%, big-league 오버 2.5 blocked, best chance per game
const BAR = { 일반승: .62, 언더: .60, 오버: .60, 핸디: .60 };
function autoPick(G, k) {
  const ok = G.C.filter(c => c.f !== '무' && c.o >= 1.31 && c.btop[k] && !(G.big && c.f === '오버')).map(c => ({ ...c, p: .7 * c.pin[k] + .3 * c.bm[k] })).filter(c => c.p >= BAR[c.f]);
  return ok.sort((a, b) => b.p - a.p || b.o - a.o)[0] || null;
}
(async () => {
  const rows = [], files = process.argv.slice(2);
  if (files.length) for (const f of files) rows.push(...csv(fs.readFileSync(f, 'utf8')).map(r => ({ ...r, _l: 'X' })));
  else for (const s of SEASONS) for (const l of LEAGUES) { try { const r = await fetch('https://www.football-data.co.uk/mmz4281/' + s + '/' + l + '.csv'); if (!r.ok) continue; rows.push(...csv(await r.text()).map(o => ({ ...o, _l: l }))); } catch (_) {} }
  const GS = rows.map(game).filter(Boolean);
  // how far the chances move (Pinnacle prices), by type, for options of 50%+
  const D = {}; const dAdd = (f, a, b) => { const t = D[f] || (D[f] = { n: 0, sum: 0, max: 0, over1: 0, sumPlain: 0 }); const d = (a - b) * 100; t.n++; t.sum += Math.abs(d); t.max = Math.max(t.max, Math.abs(d)); if (Math.abs(d) >= 1) t.over1++; };
  const LL = {}; // log-loss per family (Pinnacle), lower = better
  for (const G of GS) {
    const seenMk = new Set();
    for (const c of G.C) {
      if (c.f !== '무' && c.pin.power >= .5) { dAdd(c.f, c.pin.shin, c.pin.power); const t = D[c.f]; t.sumPlain += Math.abs(c.pin.shin - c.pin.plain) * 100; }
      const fam = c.f === '무' || c.f === '일반승' ? '승무패' : c.f === '핸디' ? '핸디' : '언오버';
      if (c.hit && !seenMk.has(fam)) { seenMk.add(fam); const t = LL[fam] || (LL[fam] = { n: 0, plain: 0, power: 0, shin: 0 }); t.n++; for (const k of NAMES) t[k] -= Math.log(Math.max(1e-6, c.pin[k])); }
    }
  }
  const dist = Object.fromEntries(Object.entries(D).map(([f, t]) => [f, { n: t.n, avgShinVsPower: +(t.sum / t.n).toFixed(2), avgShinVsPlain: +(t.sumPlain / t.n).toFixed(2), max: +t.max.toFixed(2), pctOver1: +(t.over1 / t.n * 100).toFixed(1) }]));
  const ll = Object.fromEntries(Object.entries(LL).map(([f, t]) => [f, { n: t.n, plain: +(t.plain / t.n).toFixed(5), power: +(t.power / t.n).toFixed(5), shin: +(t.shin / t.n).toFixed(5) }]));
  // A) auto rule
  const A = {}; const only = { powerOnly: T(), shinOnly: T() };
  for (const k of NAMES) A[k] = { all: T(), fam: {} };
  for (const G of GS) {
    const pk = {};
    for (const k of NAMES) { const c = autoPick(G, k); pk[k] = c; if (!c) continue; add(A[k].all, c); add(A[k].fam[c.f] || (A[k].fam[c.f] = T()), c); }
    const a = pk.power, b = pk.shin, same = a && b && a.f === b.f && a.l === b.l;
    if (a && !same) add(only.powerOnly, a); if (b && !same) add(only.shinOnly, b);
  }
  const auto = Object.fromEntries(NAMES.map(k => [k, { all: fin(A[k].all), fam: Object.fromEntries(Object.entries(A[k].fam).map(([f, t]) => [f, fin(t)])) }]));
  // B) Pinnacle-only bars (how 경기분석 / 🏀 NBA / 하키 picks are chosen: Pinnacle chance at or above a bar), every option counted
  const BARS = [.55, .58, .60, .62, .65];
  const B = {};
  for (const G of GS) for (const c of G.C) { if (c.f === '무') continue; for (const bar of BARS) for (const k of NAMES) if (c.pin[k] >= bar) { const key = c.f + '|' + Math.round(bar * 100); const t = (B[key] || (B[key] = {}))[k] || (B[key][k] = T()); add(t, c); } }
  const bars = Object.fromEntries(Object.entries(B).sort().map(([key, o]) => [key, Object.fromEntries(Object.entries(o).map(([k, t]) => [k, fin(t)]))]));
  console.log('REPORT ' + JSON.stringify({ games: GS.length, dist, logLoss: ll, auto, autoDiff: { powerOnly: fin(only.powerOnly), shinOnly: fin(only.shinOnly) }, bars }));
})();
