// R1140 (owner 12/14 00:09 "추천없음이 너무 많은데? 새로운 방법이 없냐?"): more per-game picks without dropping hit rate. Based on R1133 (owner 12/13 06:11 "경기력 배당분석 추천픽 성적 너무 안좋네 적중률 좀 올릴수있게 방법 좀 마련해봐"):
// replays both record boxes (🎯 배당분석 r1116Core, ⭐ 경기력 r1117Core) on football-data.co.uk soccer games, now with every
// market the site really picks from: 일반승 3-way, 언오버 1.5/2.5/3.5/4.5 and Betman's 3-way 핸디 ±1/±2. The site gets 핸디 and
// the non-2.5 totals chances from a Poisson fit to the overseas 일반승 + 2.5 prices (r507SoccerFit), so this does the same.
// Betman prices are simulated from the market-average fit with a Betman-sized cut. Read-only; prints one REPORT line.
const fs = require('fs');
const LEAGUES = ['E0', 'E1', 'E2', 'E3', 'SP1', 'SP2', 'I1', 'I2', 'D1', 'D2', 'F1', 'F2', 'N1', 'P1', 'B1', 'T1', 'G1', 'SC0', 'SC1'];
const SEASONS = ['2122', '2223', '2324', '2425', '2526'];
const CUT = 0.86;
function csv(t) { const L = t.replace(/\r/g, '').replace(/^﻿/, '').split('\n').filter(Boolean); const h = L[0].split(','); return L.slice(1).map(r => { const c = r.split(','); const o = {}; h.forEach((k, i) => o[k] = c[i]); return o; }); }
const pow = o => { const q = o.map(x => 1 / x); let lo = .5, hi = 4; for (let i = 0; i < 60; i++) { const k = (lo + hi) / 2, s = q.reduce((a, x) => a + Math.pow(x, k), 0); if (s > 1) lo = k; else hi = k; } const k = (lo + hi) / 2, p = q.map(x => Math.pow(x, k)), S = p.reduce((a, b) => a + b, 0); return p.map(x => x / S); };
const bet = o => Math.floor((1 + (o - 1) * CUT) * 100) / 100;
const day = s => { const m = String(s || '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/); if (!m) return null; const y = m[3].length === 2 ? 2000 + +m[3] : +m[3]; return Date.UTC(y, +m[2] - 1, +m[1]) / 864e5; };
const G = 11, fact = [1]; for (let i = 1; i < 15; i++) fact[i] = fact[i - 1] * i;
const pv = l => { const a = []; for (let k = 0; k < G; k++) a[k] = Math.exp(-l) * Math.pow(l, k) / fact[k]; return a; };
// the site's r507SoccerFit: plain Poisson matched to 승/무/패 and over 2.5
function fitErr(lh, la, o) { const ph = pv(lh), pa = pv(la); let H = 0, D = 0, A = 0, ov = 0; for (let i = 0; i < G; i++) for (let j = 0; j < G; j++) { const p = ph[i] * pa[j]; if (i > j) H += p; else if (i === j) D += p; else A += p; if (i + j > 2.5) ov += p; } let e = (H - o.h) ** 2 + (D - o.d) ** 2 + (A - o.a) ** 2; if (o.ov != null) e += (ov - o.ov) ** 2; return e; }
function fit(o) { let b = { lh: 1.4, la: 1.1 }, e = fitErr(b.lh, b.la, o); for (const st of [.4, .2, .1, .05, .02, .01]) { let moved = true, n = 0; while (moved && n++ < 30) { moved = false; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) { const lh = Math.max(.05, b.lh + dx * st), la = Math.max(.05, b.la + dy * st), e2 = fitErr(lh, la, o); if (e2 < e) { e = e2; b = { lh, la }; moved = true; } } } } return b; }
function grid(f) { const ph = pv(f.lh), pa = pv(f.la), g = []; for (let i = 0; i < G; i++) for (let j = 0; j < G; j++) g.push([i, j, ph[i] * pa[j]]); return g; }
const hc3 = (g, L) => { let W = 0, D = 0, A = 0; for (const [i, j, p] of g) { const z = i + L - j; if (z > 1e-9) W += p; else if (z < -1e-9) A += p; else D += p; } const s = W + D + A; return [W / s, D / s, A / s]; };
const tot = (g, L) => { let U = 0, O = 0; for (const [i, j, p] of g) { if (i + j < L) U += p; else O += p; } const s = U + O; return [U / s, O / s]; };

// candidate markets of one game, each choice: f, ln, l, o (Betman), p (overseas), real (real overseas price behind p), hit

function markets(x, k) {
  const n = k => { const v = +x[k]; return v > 1 ? v : null; };
  const pH = n('PSH'), pD = n('PSD'), pA = n('PSA'), aH = n('AvgH') || n('BbAvH'), aD = n('AvgD') || n('BbAvD'), aA = n('AvgA') || n('BbAvA');
  const pO = n('P>2.5'), pU = n('P<2.5'), aO = n('Avg>2.5') || n('BbAv>2.5'), aU = n('Avg<2.5') || n('BbAv<2.5');
  if (!(aH && aD && aA && aO && aU)) return null;
  const hg = +x.FTHG, ag = +x.FTAG;
  const avML = pow([aH, aD, aA]); let ovML = pH && pD && pA ? pow([pH, pD, pA]).map((v, i) => .7 * v + .3 * avML[i]) : avML;
  if (k) { const h = ovML[0] * Math.exp(k), a = ovML[2] * Math.exp(-k), s = h + ovML[1] + a; ovML[0] = h / s; ovML[1] = ovML[1] / s; ovML[2] = a / s; }
  const avOU = pow([aU, aO]), ovOU = pO && pU ? pow([pU, pO]).map((v, i) => .7 * v + .3 * avOU[i]) : avOU;
  const fo = fit({ h: ovML[0], d: ovML[1], a: ovML[2], ov: ovOU[1] }), fa = fit({ h: avML[0], d: avML[1], a: avML[2], ov: avOU[1] });
  const go = grid(fo), ga = grid(fa), M = [];
  M.push({ f: 'ML', ln: null, ch: [['승', bet(aH), ovML[0], hg > ag], ['무', bet(aD), ovML[1], hg === ag], ['패', bet(aA), ovML[2], hg < ag]], real: 1 });
  // Betman total line: 2.5 normally; menu B moves it up for high-scoring games (seen live: 3.5 / 4.5 lines)
  const lam = fa.lh + fa.la; const LB = lam < 2.85 ? 2.5 : lam < 3.55 ? 3.5 : 4.5;
  const L = MENU === 'A' ? 2.5 : LB;
  { const po = L === 2.5 ? ovOU : tot(go, L), pb = L === 2.5 ? avOU : tot(ga, L);
    M.push({ f: 'TOT', ln: L, ch: [['언더', bet(1 / pb[0]), po[0], hg + ag < L], ['오버', bet(1 / pb[1]), po[1], hg + ag > L]], real: L === 2.5 ? 1 : 0 }); }
  const homeFav = avML[0] >= avML[2], favP = Math.max(avML[0], avML[2]);
  const HL = favP >= .62 ? (homeFav ? -2 : 2) : (homeFav ? -1 : 1);
  { const po = hc3(go, HL), pb = hc3(ga, HL), z = hg + HL - ag;
    M.push({ f: 'HC', ln: HL, ch: [['승', bet(1 / pb[0]), po[0], z > 0], ['무', bet(1 / pb[1]), po[1], z === 0], ['패', bet(1 / pb[2]), po[2], z < 0]], real: 0, mg: z === 0 }); }
  return { M };
}
let MENU = process.env.MENU || 'B';
// the site's per-game rule (r1116Core): Betman favourite of a market, odds band, chance bars; prefers a non-plus pick
// R1152 (owner 12/14 "너무 저배당은 핸디캡 언오버로 변경해주고 적중률 올려줘"): a game is low-odds when Betman's 일반승 favourite pays under minO
const lowOf = M => { const m = M.find(x => x.f === 'ML'); return !!m && Math.min(m.ch[0][1], m.ch[2][1]) < 1.31; };
function pick(M, o0) {
  let best = null, keep = null;
  const low = lowOf(M), o = low && o0.low ? Object.assign({}, o0, o0.low) : o0;
  for (const x of M) {
    if (x.f === 'HC' && Math.abs(x.ln) >= 2 && !o.hc2) continue; // R1138: 2-goal handicaps out (soccer)
    if (x.f === 'HC' && o.fit === 'off') continue;
    if (x.f === 'TOT' && !x.real && o.fit === 'off' && o.fitTot !== 'on') continue;
    const lo = Math.min(...x.ch.map(c => c[1]));
    for (const [l, od, p, hit] of x.ch) {
      if (l === '무') continue;
      let need = x.f === 'ML' ? o.ml : o.bar;
      if (!x.real && x.f !== 'ML') need = Math.max(need, o.fit === 'off' ? o.bar : o.fit);
      if (x.f === 'TOT' && l === '오버') need += o.over || 0;
      if (od < o.minO || od > o.maxO || od > lo + 1e-9 || p < need) continue;
      const c = { f: x.f, ln: x.ln, l, o: od, p, hit, real: x.real, plus: x.f === 'HC' && ((l === '승' && x.ln > 0) || (l === '패' && x.ln < 0)) };
      if (o.noPlus && c.plus) continue;
      if (!best || p > best.p) best = c; if (!c.plus && (!keep || p > keep.p)) keep = c;
    }
  }
  return keep || best;
}

// R1153 (owner 12/14 22:07 "보정 시험해봐"): does nudging the odds-based chance with recent form (last 5 games' points and goal
// difference) and rest days (days since each team's previous game) make it match real results better, and do per-game picks hit more?
// Fit on 21/22~23/24, judged on 24/25~25/26. Injuries are not in this data. Read-only; prints one REPORT line.
const OPT = { bar: .60, ml: .64, fit: .60, over: 0, minO: 1.31, maxO: 2.2 };
const TUNE = ['2122', '2223', '2324'], TEST = ['2425', '2526'];
(async () => {
  const S = [];
  for (const s of [...TUNE, ...TEST]) for (const l of LEAGUES) { try { const r = await fetch('https://www.football-data.co.uk/mmz4281/' + s + '/' + l + '.csv'); if (!r.ok) continue;
    const rows = csv(await r.text()).filter(x => day(x.Date) != null && x.FTHG !== '' && x.FTHG != null).sort((a, b) => day(a.Date) - day(b.Date));
    const H = {}; const hist = t => H[t] || (H[t] = { g: [], last: null });
    for (const x of rows) { const d = day(x.Date), th = hist(x.HomeTeam), ta = hist(x.AwayTeam);
      const f5 = t => { const g = t.g.slice(-5); if (g.length < 3) return null; return [g.reduce((a, v) => a + v[0], 0) / g.length, g.reduce((a, v) => a + v[1], 0) / g.length]; };
      const fh = f5(th), fa = f5(ta);
      const rest = t => t.last == null ? 7 : Math.min(14, d - t.last);
      x._f = fh && fa ? [fh[0] - fa[0], fh[1] - fa[1], Math.max(-7, Math.min(7, rest(th) - rest(ta))), Math.min(rest(th), 4) - Math.min(rest(ta), 4)] : null;
      x._d = d; x._p = TUNE.includes(s) ? 'tune' : 'test';
      const hg = +x.FTHG, ag = +x.FTAG;
      th.g.push([hg > ag ? 3 : hg === ag ? 1 : 0, hg - ag]); ta.g.push([ag > hg ? 3 : hg === ag ? 1 : 0, ag - hg]); th.last = d; ta.last = d;
      S.push(x); } } catch (_) {} }
  // samples: overseas 3-way chance + outcome
  const smp = [];
  for (const x of S) { if (!x._f) continue; const n = k => { const v = +x[k]; return v > 1 ? v : null; };
    const aH = n('AvgH') || n('BbAvH'), aD = n('AvgD') || n('BbAvD'), aA = n('AvgA') || n('BbAvA'), pH = n('PSH'), pD = n('PSD'), pA = n('PSA'); if (!(aH && aD && aA)) continue;
    const av = pow([aH, aD, aA]), ov = pH && pD && pA ? pow([pH, pD, pA]).map((v, i) => .7 * v + .3 * av[i]) : av;
    const hg = +x.FTHG, ag = +x.FTAG; smp.push({ x, p: ov, y: hg > ag ? 0 : hg === ag ? 1 : 2, f: x._f, part: x._p }); }
  const adj = (p, k) => { const h = p[0] * Math.exp(k), a = p[2] * Math.exp(-k), s = h + p[1] + a; return [h / s, p[1] / s, a / s]; };
  const kOf = (b, f) => b[0] * f[0] + b[1] * f[1] + b[2] * f[2] + b[3] * f[3];
  const LL = (b, part) => { let s = 0, n = 0; for (const z of smp) if (z.part === part) { s -= Math.log(Math.max(1e-9, adj(z.p, kOf(b, z.f))[z.y])); n++; } return s / n; };
  let b = [0, 0, 0, 0], e = LL(b, 'tune');
  for (const st of [.1, .05, .02, .01, .005, .002, .001]) { let moved = true, it = 0; while (moved && it++ < 40) { moved = false; for (let i = 0; i < 4; i++) for (const sg of [1, -1]) { const t = b.slice(); t[i] += sg * st; const e2 = LL(t, 'tune'); if (e2 < e - 1e-9) { e = e2; b = t; moved = true; } } } }
  // single-feature fits too, to see which helps
  const one = i => { let c = [0, 0, 0, 0], ee = LL(c, 'tune'); for (const st of [.1, .05, .02, .01, .005, .002, .001]) { let mv = true, it = 0; while (mv && it++ < 40) { mv = false; for (const sg of [1, -1]) { const t = c.slice(); t[i] += sg * st; const e2 = LL(t, 'tune'); if (e2 < ee - 1e-9) { ee = e2; c = t; mv = true; } } } } return { b: c[i], tuneLL: +ee.toFixed(5), testLL: +LL(c, 'test').toFixed(5) }; };
  // calibration of the favourite side at 55%+: claimed vs real, base vs adjusted
  const cal = bb => { const out = {}; for (const z of smp) { if (z.part !== 'test') continue; const q = adj(z.p, kOf(bb, z.f)); const i = q[0] >= q[2] ? 0 : 2; const bin = Math.floor(q[i] * 20) / 20; if (bin < .55) continue; const t = out[bin.toFixed(2)] || (out[bin.toFixed(2)] = [0, 0, 0]); t[0]++; t[1] += z.y === i ? 1 : 0; t[2] += q[i]; } for (const k in out) out[k] = [out[k][0], +(out[k][1] / out[k][0] * 100).toFixed(1), +(out[k][2] / out[k][0] * 100).toFixed(1)]; return out; };
  // per-game picks under today's soccer rule, base vs adjusted chances
  const T = () => ({ n: 0, hit: 0, p: 0 }), days = new Set(), R = { base: T(), adj: T(), both: T() }; let flips = 0;
  for (const z of smp) { if (z.part !== 'test') continue; days.add(z.x._d); MENU = 'B';
    const g0 = markets(z.x), g1 = markets(z.x, kOf(b, z.f)); if (!g0 || !g1) continue;
    const c0 = pick(g0.M, OPT), c1 = pick(g1.M, OPT);
    if (c0) { R.base.n++; R.base.hit += c0.hit ? 1 : 0; R.base.p += c0.p; }
    if (c1) { R.adj.n++; R.adj.hit += c1.hit ? 1 : 0; R.adj.p += c1.p; }
    if (c0 && c1 && c0.f === c1.f && c0.l === c1.l && c0.ln === c1.ln) { R.both.n++; R.both.hit += c0.hit ? 1 : 0; R.both.p += c0.p; }
    if (!!c0 !== !!c1 || (c0 && c1 && (c0.f !== c1.f || c0.l !== c1.l))) flips++; }
  const fin = t => ({ n: t.n, perDay: +(t.n / days.size).toFixed(2), hit: t.n ? +(t.hit / t.n * 100).toFixed(1) : null, claim: t.n ? +(t.p / t.n * 100).toFixed(1) : null });
  console.log('REPORT ' + JSON.stringify({ samples: { tune: smp.filter(z => z.part === 'tune').length, test: smp.filter(z => z.part === 'test').length }, coef: b.map(v => +v.toFixed(3)), LL: { tuneBase: +LL([0, 0, 0, 0], 'tune').toFixed(5), tuneAdj: +e.toFixed(5), testBase: +LL([0, 0, 0, 0], 'test').toFixed(5), testAdj: +LL(b, 'test').toFixed(5) }, single: { form: one(0), goals: one(1), rest: one(2), rest4: one(3) }, calBase: cal([0, 0, 0, 0]), calAdj: cal(b), picks: { base: fin(R.base), adj: fin(R.adj), same: fin(R.both), changed: flips, days: days.size } }));
})();
