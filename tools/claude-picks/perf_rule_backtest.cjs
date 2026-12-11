// R1117 (owner 12/11 16:18 "경기력분석도 비슷하게 적중률 올리는방법으로 추천픽은 하나만 방식으로 고퀄리티하게 만들어줘"):
// plays the site's 경기력 model (R704 soccer: recency-weighted goals, home/away split, shots on target, rest, Elo -> Dixon-Coles grid)
// back on free historical soccer data (football-data.co.uk: results, shots, Pinnacle + market-average prices — the same files R992/R1116 use)
// and compares the old 경기력 picks (경기력 예상 = best model chance at 1.31+, 경기력 베스트 = model 60%+) with one-pick-a-game rules where
// the 경기력 model and the overseas price must agree. Betman prices are simulated from the market average with a Betman-sized cut.
// Read-only; prints one REPORT line. usage: node perf_rule_backtest.cjs [csv files...]
const fs = require('fs');
const LEAGUES = ['E0', 'E1', 'E2', 'E3', 'SP1', 'SP2', 'I1', 'I2', 'D1', 'D2', 'F1', 'F2', 'N1', 'P1', 'B1', 'T1', 'G1', 'SC0', 'SC1'];
const SEASONS = ['2122', '2223', '2324', '2425', '2526'];
const CUT = 0.86;
function csv(t) { const L = t.replace(/\r/g, '').replace(/^﻿/, '').split('\n').filter(Boolean); const h = L[0].split(','); return L.slice(1).map(r => { const c = r.split(','); const o = {}; h.forEach((k, i) => o[k] = c[i]); return o; }); }
const pow = o => { const q = o.map(x => 1 / x); let lo = .5, hi = 4; for (let i = 0; i < 60; i++) { const k = (lo + hi) / 2, s = q.reduce((a, x) => a + Math.pow(x, k), 0); if (s > 1) lo = k; else hi = k; } const k = (lo + hi) / 2, p = q.map(x => Math.pow(x, k)), S = p.reduce((a, b) => a + b, 0); return p.map(x => x / S); };
const bet = o => Math.floor((1 + (o - 1) * CUT) * 100) / 100;
const fact = [1]; for (let i = 1; i < 15; i++) fact[i] = fact[i - 1] * i;
const pois = (l, k) => Math.exp(-l) * Math.pow(l, k) / fact[k];
const day = s => { const m = String(s || '').match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/); if (!m) return null; const y = m[3].length === 2 ? 2000 + +m[3] : +m[3]; return Date.UTC(y, +m[2] - 1, +m[1]) / 864e5; };

// --- the site's R704 soccer model, same constants ---
const W = (rows, fn) => { let s = 0, w = 0; rows.forEach((r, i) => { const v = fn(r); if (!Number.isFinite(v)) return; const q = Math.pow(.85, i); s += v * q; w += q; }); return w ? s / w : null; };
const shrink = (x, n, prior, k) => x == null ? prior : (x * n + prior * k) / (n + k);
function side(hist, home) { // hist: newest first, same league
  const rows = hist.slice(0, 5); if (!rows.length) return null;
  let gf = W(rows, r => r.gf), ga = W(rows, r => r.ga);
  const v = hist.filter(r => r.home === home).slice(0, 5); if (v.length >= 3) { gf = .7 * gf + .3 * v.reduce((a, r) => a + r.gf, 0) / v.length; ga = .7 * ga + .3 * v.reduce((a, r) => a + r.ga, 0) / v.length; }
  const sh = rows.filter(r => Number.isFinite(r.sot) && Number.isFinite(r.sota));
  const avg = k => sh.reduce((a, r) => a + r[k], 0) / sh.length;
  const x = sh.length >= 3 ? { sot: avg('sot'), sh: avg('sh'), sota: avg('sota'), sha: avg('sha') } : null;
  return { n: rows.length, gf, ga, x, last: hist[0].d };
}
function model(H, A, eloD, rest) {
  let ah = shrink(H.gf, H.n, 1.3, 2), dh = shrink(H.ga, H.n, 1.3, 2), aa = shrink(A.gf, A.n, 1.3, 2), da = shrink(A.ga, A.n, 1.3, 2);
  const xg = t => t.x ? { f: .30 * t.x.sot + .035 * Math.max(0, (t.x.sh || t.x.sot) - t.x.sot), a: .30 * t.x.sota + .035 * Math.max(0, (t.x.sha || t.x.sota) - t.x.sota) } : null;
  const xh = xg(H), xa = xg(A); if (xh) { ah = .6 * ah + .4 * xh.f; dh = .6 * dh + .4 * xh.a; } if (xa) { aa = .6 * aa + .4 * xa.f; da = .6 * da + .4 * xa.a; }
  let lh = Math.sqrt(ah * da) * 1.10, la = Math.sqrt(aa * dh) / 1.10;
  if (rest) { if (rest.h < 3 && rest.a >= 4) { lh *= .95; la *= 1.04; } else if (rest.a < 3 && rest.h >= 4) { la *= .95; lh *= 1.04; } }
  if (eloD != null) { const f = Math.exp(.0016 * eloD); lh *= Math.sqrt(f); la /= Math.sqrt(f); }
  lh = Math.min(4, Math.max(.2, lh)); la = Math.min(4, Math.max(.2, la));
  const rho = -.08; let ph = 0, pd = 0, pa = 0, pu = 0, s = 0;
  for (let i = 0; i <= 10; i++) for (let j = 0; j <= 10; j++) { let p = pois(lh, i) * pois(la, j); if (i === 0 && j === 0) p *= 1 - lh * la * rho; else if (i === 0 && j === 1) p *= 1 + lh * rho; else if (i === 1 && j === 0) p *= 1 + la * rho; else if (i === 1 && j === 1) p *= 1 - rho; s += p; if (i > j) ph += p; else if (i === j) pd += p; else pa += p; if (i + j < 2.5) pu += p; }
  return { ml: [ph / s, pd / s, pa / s], ou: [pu / s, 1 - pu / s] };
}

// --- candidate choices of one game: Betman price, 경기력 chance, overseas chance, result ---
function choices(x, m) {
  const n = k => { const v = +x[k]; return v > 1 ? v : null; };
  const pH = n('PSH'), pD = n('PSD'), pA = n('PSA'), aH = n('AvgH') || n('BbAvH'), aD = n('AvgD') || n('BbAvD'), aA = n('AvgA') || n('BbAvA');
  const pO = n('P>2.5'), pU = n('P<2.5'), aO = n('Avg>2.5') || n('BbAv>2.5'), aU = n('Avg<2.5') || n('BbAv<2.5');
  const hg = +x.FTHG, ag = +x.FTAG; const C = [];
  if (aH && aD && aA) {
    const B = [bet(aH), bet(aD), bet(aA)], bw = pow(B), ov = pH && pD && pA ? pow([pH, pD, pA]).map((v, i) => .7 * v + .3 * pow([aH, aD, aA])[i]) : pow([aH, aD, aA]), win = [hg > ag, hg === ag, hg < ag];
    const mt = m.ml.indexOf(Math.max(...m.ml)), ot = ov.indexOf(Math.max(...ov)), bt = bw.indexOf(Math.max(...bw));
    ['승', '무', '패'].forEach((l, i) => C.push({ f: 'ML', l, o: B[i], m: m.ml[i], ov: ov[i], bw: bw[i], mTop: mt === i, oTop: ot === i, bTop: bt === i, hit: win[i] }));
  }
  if (aO && aU) {
    const B = [bet(aU), bet(aO)], bw = pow(B), ov = pO && pU ? pow([pU, pO]).map((v, i) => .7 * v + .3 * pow([aU, aO])[i]) : pow([aU, aO]), win = [hg + ag < 2.5, hg + ag > 2.5];
    ['언더', '오버'].forEach((l, i) => C.push({ f: 'OU', l, o: B[i], m: m.ou[i], ov: ov[i], bw: bw[i], mTop: m.ou[i] >= .5, oTop: ov[i] >= .5, bTop: bw[i] >= .5, hit: win[i] }));
  }
  return C;
}
// old 경기력 예상 (R792: best 경기력 chance at over 1.31, no draw; recorded when 50%+) and 경기력 베스트 (R709: 경기력 60%+)
function oldMl(C) { const ok = C.filter(c => c.l !== '무' && c.o > 1.31).sort((a, b) => b.m - a.m)[0]; return ok && ok.m >= .5 ? ok : null; }
function oldBest(C) { const ok = C.filter(c => c.l !== '무' && c.o > 1.31 && c.m >= .6).sort((a, b) => b.m - a.m)[0]; return ok || null; }
// new: one pick a game, 경기력 and overseas must point the same way, Betman too; chance = wM × 경기력 + (1-wM) × overseas
const NEW = { wM: .3, minO: 1.4, maxO: 2.2, minP: .56, mlMin: .6, mMin: .5, strong: .62 };
function newPick(C, o = NEW) {
  const ok = C.filter(c => c.l !== '무' && c.o >= o.minO && c.o <= o.maxO && c.bTop && c.oTop && (o.noAgree || c.mTop) && c.m >= (o.mMin || 0) && (o.veto == null || c.m >= o.veto) && (!o.fam || c.f === o.fam))
    .map(c => ({ ...c, p: o.wM * c.m + (1 - o.wM) * c.ov })).filter(c => c.p >= (c.f === 'ML' ? o.mlMin : o.minP) && (o.gap == null || c.m >= c.ov - o.gap));
  return ok.sort((a, b) => b.p - a.p)[0] || null;
}
const T = () => ({ n: 0, hit: 0, ret: 0, odds: 0, p: 0 });
const add = (t, c, p) => { t.n++; t.odds += c.o; t.p += p; if (c.hit) { t.hit++; t.ret += c.o; } };
const fin = (t, g) => ({ n: t.n, perGame: +(t.n / g).toFixed(3), hit: t.n ? +(t.hit / t.n * 100).toFixed(1) : null, avgOdds: t.n ? +(t.odds / t.n).toFixed(2) : null, avgClaim: t.n ? +(t.p / t.n * 100).toFixed(1) : null, ret: t.n ? +(t.ret / t.n).toFixed(3) : null });

(async () => {
  const sets = [];
  const files = process.argv.slice(2);
  if (files.length) for (const f of files) sets.push(csv(fs.readFileSync(f, 'utf8')));
  else for (const s of SEASONS) for (const l of LEAGUES) { try { const r = await fetch('https://www.football-data.co.uk/mmz4281/' + s + '/' + l + '.csv'); if (!r.ok) continue; sets.push(csv(await r.text())); } catch (_) {} }
  const V = {}; const OV = { ...NEW, wM: 0, mMin: 0, noAgree: 1 };
  for (const [t, ml] of [[.55, .58], [.56, .60], [.58, .62], [.60, .63]]) {
    V['ov' + t * 100] = { ...OV, minP: t, mlMin: ml }; V['agree' + t * 100] = { ...NEW, minP: t, mlMin: ml }; V['agreeW0_' + t * 100] = { ...NEW, wM: 0, minP: t, mlMin: ml };
    V['veto45_' + t * 100] = { ...OV, minP: t, mlMin: ml, veto: .45 }; V['veto50_' + t * 100] = { ...OV, minP: t, mlMin: ml, veto: .50 }; V['gap5_' + t * 100] = { ...OV, minP: t, mlMin: ml, gap: .05 };
  }
  for (const f of ['ML', 'OU']) { V['ov56_' + f] = { ...OV, fam: f }; V['agree56_' + f] = { ...NEW, fam: f }; V['veto50_56_' + f] = { ...OV, veto: .5, fam: f }; }
  const R = { ml: T(), best: T(), nw: T(), ng: T(), ny: T(), v: {} }; for (const k in V) R.v[k] = T();
  const cal = {}, calOv = {}, byOdds = {}, oldByOdds = {}, band = o => o < 1.5 ? '1.40~1.49' : o < 1.7 ? '1.50~1.69' : o < 1.9 ? '1.70~1.89' : '1.90+';
  let games = 0;
  for (const rows of sets) {
    const hist = new Map(), elo = new Map(), cnt = new Map(); const gm = rows.map(x => ({ x, d: day(x.Date) })).filter(g => g.d != null && g.x.HomeTeam && g.x.FTHG !== '' && g.x.FTHG != null).sort((a, b) => a.d - b.d);
    for (const { x, d } of gm) {
      const h = x.HomeTeam, a = x.AwayTeam, hg = +x.FTHG, ag = +x.FTAG; if (!Number.isFinite(hg) || !Number.isFinite(ag)) continue;
      const Hh = hist.get(h) || [], Ah = hist.get(a) || [];
      if (Hh.length >= 3 && Ah.length >= 3) {
        const H = side(Hh, true), A = side(Ah, false);
        const eh = elo.get(h), ea = elo.get(a), eloD = (cnt.get(h) || 0) >= 5 && (cnt.get(a) || 0) >= 5 ? eh - ea : null;
        const rh = d - H.last, ra = d - A.last, rest = rh <= 9 && ra <= 9 ? { h: rh, a: ra } : null;
        const m = model(H, A, eloD, rest), C = choices(x, m);
        if (C.length) {
          games++;
          for (const c of C) { if (c.l === '무') continue; const b = Math.min(19, Math.floor(c.m * 20)) / 20; const t = cal[c.f + ' ' + b.toFixed(2)] || (cal[c.f + ' ' + b.toFixed(2)] = [0, 0]); t[0] += c.hit ? 1 : 0; t[1]++; }
          const o1 = oldMl(C); if (o1) { add(R.ml, o1, o1.m); const b = o1.o < 1.4 ? '1.31~1.39' : band(o1.o); add(oldByOdds[b] || (oldByOdds[b] = T()), o1, o1.m); }
          const o2 = oldBest(C); if (o2) add(R.best, o2, o2.m);
          const n1 = newPick(C); if (n1) { add(R.nw, n1, n1.p); add(n1.p >= NEW.strong ? R.ng : R.ny, n1, n1.p); add(byOdds[band(n1.o)] || (byOdds[band(n1.o)] = T()), n1, n1.p); }
          for (const k in V) { const o = V[k]; const c = newPick(C, o); if (c) add(R.v[k], c, c.p); }
        }
      }
      const sh = (k) => { const v = +x[k]; return Number.isFinite(v) && x[k] !== '' ? v : NaN; };
      const rec = (gf, ga, home, sot, sota, s1, s2) => ({ d, gf, ga, home, sot, sota, sh: s1, sha: s2 });
      hist.set(h, [rec(hg, ag, true, sh('HST'), sh('AST'), sh('HS'), sh('AS')), ...Hh].slice(0, 12));
      hist.set(a, [rec(ag, hg, false, sh('AST'), sh('HST'), sh('AS'), sh('HS')), ...Ah].slice(0, 12));
      const EH = elo.has(h) ? elo.get(h) : 1500, EA = elo.has(a) ? elo.get(a) : 1500, ex = 1 / (1 + Math.pow(10, -(EH + 60 - EA) / 400)), sc = hg > ag ? 1 : hg === ag ? .5 : 0;
      elo.set(h, EH + 20 * (sc - ex)); elo.set(a, EA - 20 * (sc - ex)); cnt.set(h, (cnt.get(h) || 0) + 1); cnt.set(a, (cnt.get(a) || 0) + 1);
    }
  }
  const out = { games, cut: CUT, old: { 경기력예상: fin(R.ml, games), 경기력베스트: fin(R.best, games) }, new: { 전체: fin(R.nw, games), 강력: fin(R.ng, games), 추천: fin(R.ny, games) }, variants: {}, newByOdds: {}, oldByOdds: {}, cal: {} };
  for (const k in V) out.variants[k] = fin(R.v[k], games);
  for (const k in byOdds) out.newByOdds[k] = fin(byOdds[k], games);
  for (const k in oldByOdds) out.oldByOdds[k] = fin(oldByOdds[k], games);
  for (const k of Object.keys(cal).sort()) out.cal[k] = [cal[k][1], +(cal[k][0] / cal[k][1] * 100).toFixed(1)];
  console.log('REPORT ' + JSON.stringify(out));
})();
