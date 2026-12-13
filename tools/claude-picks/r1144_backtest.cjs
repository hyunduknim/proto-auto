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
function markets(x) {
  const n = k => { const v = +x[k]; return v > 1 ? v : null; };
  const pH = n('PSH'), pD = n('PSD'), pA = n('PSA'), aH = n('AvgH') || n('BbAvH'), aD = n('AvgD') || n('BbAvD'), aA = n('AvgA') || n('BbAvA');
  const pO = n('P>2.5'), pU = n('P<2.5'), aO = n('Avg>2.5') || n('BbAv>2.5'), aU = n('Avg<2.5') || n('BbAv<2.5');
  if (!(aH && aD && aA && aO && aU)) return null;
  const hg = +x.FTHG, ag = +x.FTAG;
  const avML = pow([aH, aD, aA]), ovML = pH && pD && pA ? pow([pH, pD, pA]).map((v, i) => .7 * v + .3 * avML[i]) : avML;
  const avOU = pow([aU, aO]), ovOU = pO && pU ? pow([pU, pO]).map((v, i) => .7 * v + .3 * avOU[i]) : avOU;
  const fo = fit({ h: ovML[0], d: ovML[1], a: ovML[2], ov: ovOU[1] }), fa = fit({ h: avML[0], d: avML[1], a: avML[2], ov: avOU[1] });
  const go = grid(fo), ga = grid(fa), M = [];
  M.push({ f: 'ML', ln: null, ch: [['승', bet(aH), ovML[0], hg > ag], ['무', bet(aD), ovML[1], hg === ag], ['패', bet(aA), ovML[2], hg < ag]], real: 1 });
  for (const L of (process.env.REAL ? [2.5] : [1.5, 2.5, 3.5, 4.5])) {
    const po = L === 2.5 ? ovOU : tot(go, L), pb = L === 2.5 ? avOU : tot(ga, L);
    M.push({ f: 'TOT', ln: L, ch: [['언더', bet(1 / pb[0]), po[0], hg + ag < L], ['오버', bet(1 / pb[1]), po[1], hg + ag > L]], real: L === 2.5 ? 1 : 0 });
  }
  const homeFav = avML[0] >= avML[2], favP = Math.max(avML[0], avML[2]);
  let lines = [homeFav ? -1 : 1]; if (favP >= .62) lines.push(homeFav ? -2 : 2); if (process.env.REAL) lines = [lines[lines.length - 1]];
  for (const L of lines) {
    const po = hc3(go, L), pb = hc3(ga, L), z = hg + L - ag;
    M.push({ f: 'HC', ln: L, ch: [['승', bet(1 / pb[0]), po[0], z > 0], ['무', bet(1 / pb[1]), po[1], z === 0], ['패', bet(1 / pb[2]), po[2], z < 0]], real: 0, mg: z === 0 });
  }
  return { M, fo };
}
// R1144 (owner 12/14 01:46 "너무 정배위주 아님?"): how much is the per-game pick 정배, and what happens if 역배 / higher prices are mixed in.
// pick(): fav=true keeps the site's rule (only the lowest-priced side of each market). by:'ev' ranks by chance x Betman price.
function pick(M, o) {
  let best = null, keep = null;
  for (const x of M) {
    if (o.only && !o.only(x)) continue;
    const lo = Math.min(...x.ch.map(c => c[1]));
    for (const [l, od, p, hit] of x.ch) {
      if (l === '무' && !o.draw) continue;
      const need = x.f === 'ML' ? o.mlMin : x.f === 'HC' ? (o.hcMin || o.minP) : o.minP;
      const isFav = od <= lo + 1e-9;
      if (o.fav !== false && !isFav) continue;
      if (od < o.minO || od > o.maxO || p < need || (o.val && p * od < o.val)) continue;
      const c = { f: x.f, ln: x.ln, l, o: od, p, hit, fav: isFav, plus: x.f === 'HC' && ((l === '승' && x.ln > 0) || (l === '패' && x.ln < 0)), drawLine: x.f === 'HC' && x.mg };
      const sc = o.by === 'ev' ? p * od : p;
      if (!best || sc > best.sc) best = { ...c, sc };
      if (!c.plus && (!keep || sc > keep.sc)) keep = { ...c, sc };
    }
  }
  return o.by === 'ev' ? best : (keep || best);
}
const T = () => ({ n: 0, hit: 0, odds: 0, ret: 0, p: 0, dog: 0, mlFav: 0, hcPlus: 0, tot: 0 });
const add = (t, c) => { t.n++; t.odds += c.o; t.p += c.p; if (c.hit) { t.hit++; t.ret += c.o; } if (c.f === 'ML') { if (c.fav) t.mlFav++; else t.dog++; } else if (c.f === 'HC') { if (c.plus) t.hcPlus++; else if (!c.fav) t.dog++; } else t.tot++; };
const pc = (a, n) => n ? +(a / n * 100).toFixed(1) : null;
const fin = (t, d) => ({ n: t.n, perDay: +(t.n / d).toFixed(2), hit: pc(t.hit, t.n), avgOdds: t.n ? +(t.odds / t.n).toFixed(2) : null, back100: t.n ? +(t.ret / t.n * 100).toFixed(1) : null, claim: pc(t.p, t.n), mlFavShare: pc(t.mlFav, t.n), dogShare: pc(t.dog, t.n), hcPlusShare: pc(t.hcPlus, t.n), totShare: pc(t.tot, t.n) });
const LIVE = { minO: 1.31, maxO: 2.2, minP: .60, mlMin: .64, hcMin: .60 };
// second-chance rules only for games the live rule leaves empty
const EXTRA = {
  val100: { minO: 1.6, maxO: 4.5, minP: .30, mlMin: .30, hcMin: .30, fav: false, val: 1.00, by: 'ev' },
  val103: { minO: 1.6, maxO: 4.5, minP: .30, mlMin: .30, hcMin: .30, fav: false, val: 1.03, by: 'ev' },
  val106: { minO: 1.6, maxO: 4.5, minP: .30, mlMin: .30, hcMin: .30, fav: false, val: 1.06, by: 'ev' },
  dog50: { minO: 1.6, maxO: 3.0, minP: .50, mlMin: .50, hcMin: .50, fav: false, by: 'ev' },
  dog45v: { minO: 1.6, maxO: 3.0, minP: .45, mlMin: .45, hcMin: .45, fav: false, val: 1.0, by: 'ev' },
  dogML: { minO: 1.8, maxO: 4.5, minP: .3, mlMin: .30, fav: false, val: 1.0, by: 'ev', only: x => x.f === 'ML' },
  fav55_o16: { minO: 1.6, maxO: 2.5, minP: .55, mlMin: .55, hcMin: .55 },
};
// whole-rule alternatives
const ALT = {
  live: LIVE,
  allDogOK_bar60: { ...LIVE, fav: false },
  min16_bar55: { minO: 1.6, maxO: 2.5, minP: .55, mlMin: .58, hcMin: .58 },
  min15_bar57: { minO: 1.5, maxO: 2.5, minP: .57, mlMin: .60, hcMin: .60 },
  ev_p55: { minO: 1.31, maxO: 3.0, minP: .55, mlMin: .55, hcMin: .55, fav: false, by: 'ev' },
  ev_p50: { minO: 1.31, maxO: 3.0, minP: .50, mlMin: .50, hcMin: .50, fav: false, by: 'ev' },
};
(async () => {
  const sets = [];
  for (const s of SEASONS) for (const l of LEAGUES) { try { const r = await fetch('https://www.football-data.co.uk/mmz4281/' + s + '/' + l + '.csv'); if (!r.ok) continue; sets.push(csv(await r.text())); } catch (_) {} }
  const A = {}, X = {}, XC = {}, days = new Set(); for (const k in ALT) A[k] = T(); for (const k in EXTRA) { X[k] = T(); XC[k] = T(); }
  const band = {}; let games = 0, liveEmpty = 0;
  for (const rows of sets) for (const x of rows) {
    const d = day(x.Date); if (d == null || x.FTHG === '' || x.FTHG == null) continue;
    const g = markets(x); if (!g) continue; games++; days.add(d);
    for (const k in ALT) { const c = pick(g.M, ALT[k]); if (c) add(A[k], c); }
    const base = pick(g.M, LIVE);
    if (base) for (const k in EXTRA) add(XC[k], base);
    else { liveEmpty++; for (const k in EXTRA) { const c = pick(g.M, EXTRA[k]); if (c) { add(X[k], c); add(XC[k], c); } } }
    // every non-무 side by Betman price band: is it the favourite, and how often does it win
    for (const m of g.M) { const lo = Math.min(...m.ch.map(c => c[1])); for (const [l, od, p, hit] of m.ch) { if (l === '무') continue; const b = m.f + (od <= lo + 1e-9 ? ' 정배 ' : ' 역배 ') + (od < 1.5 ? '<1.5' : od < 1.8 ? '1.5-1.8' : od < 2.2 ? '1.8-2.2' : od < 3 ? '2.2-3' : '3+'); const t = band[b] || (band[b] = T()); add(t, { f: 'X', o: od, p, hit }); } }
  }
  const nd = days.size, out = { games, days: nd, liveEmptyPct: pc(liveEmpty, games), alt: {}, extraOnly: {}, liveplusExtra: {}, band: {} };
  for (const k in ALT) out.alt[k] = fin(A[k], nd);
  for (const k in EXTRA) { out.extraOnly[k] = fin(X[k], nd); out.liveplusExtra[k] = fin(XC[k], nd); }
  for (const k of Object.keys(band).sort()) { const t = band[k]; out.band[k] = [t.n, pc(t.hit, t.n), +(t.ret / t.n * 100).toFixed(1)]; }
  console.log('REPORT ' + JSON.stringify(out));
})();
