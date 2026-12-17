// R1188 (owner 12/17 21:45 "전에 양팀득점 확률 나왔던데 없어졋네? 확률 높은걸로 만들어줘"): how often does the site's
// 양팀득점 number (fill_ana.cjs pinBtts: Dixon-Coles grid fitted to Pinnacle 1X2 + over/under 2.5) come true, by chance band?
// Free football-data.co.uk results + Pinnacle odds (same files as soccer_backtest.cjs). Prints a REPORT line; writes nothing.
const LEAGUES = ['E0', 'E1', 'E2', 'SP1', 'SP2', 'I1', 'I2', 'D1', 'D2', 'F1', 'F2', 'N1', 'P1', 'B1', 'T1', 'G1', 'SC0'];
const BIG = new Set(['E0', 'SP1', 'I1', 'D1', 'F1']);
const SEASONS = ['2122', '2223', '2324', '2425', '2526'];
const fact = [1]; for (let i = 1; i < 15; i++) fact[i] = fact[i - 1] * i;
const pois = (l, k) => Math.exp(-l) * Math.pow(l, k) / fact[k];
function csv(t) { const L = t.replace(/\r/g, '').split('\n').filter(Boolean); const h = L[0].split(','); return L.slice(1).map(r => { const c = r.split(','); const o = {}; h.forEach((k, i) => o[k] = c[i]); return o; }); }
const nv = (...o) => { const inv = o.map(x => 1 / x), s = inv.reduce((a, b) => a + b, 0); return inv.map(x => x / s); };
// same grid as pinBtts (T 1.2..5.0, share 0.1..0.9, rho -0.075, 11x11), precomputed once
const RHO = -0.075, G = [];
for (let T = 1.2; T <= 5.0; T += 0.05) for (let sh = 0.1; sh <= 0.9; sh += 0.01) {
  const lh = T * sh, la = T - lh; let w = 0, l = 0, o = 0, b = 0, s = 0;
  for (let i = 0; i < 11; i++) for (let j = 0; j < 11; j++) {
    let q = pois(lh, i) * pois(la, j);
    if (i === 0 && j === 0) q *= 1 - lh * la * RHO; else if (i === 0 && j === 1) q *= 1 + lh * RHO; else if (i === 1 && j === 0) q *= 1 + la * RHO; else if (i === 1 && j === 1) q *= 1 - RHO;
    s += q; if (i > j) w += q; else if (i < j) l += q; if (i + j > 2.5) o += q; if (i > 0 && j > 0) b += q;
  }
  G.push([w / s, l / s, o / s, b / s]);
}
const fitB = (pw, pl, po) => { let be = Infinity, bb = null; for (const g of G) { const e = (g[0] - pw) ** 2 + (g[1] - pl) ** 2 + (g[2] - po) ** 2; if (e < be) { be = e; bb = g[3]; } } return bb; };
(async () => {
  const M = [];
  for (const s of SEASONS) for (const l of LEAGUES) {
    try {
      const r = await fetch('https://www.football-data.co.uk/mmz4281/' + s + '/' + l + '.csv'); if (!r.ok) continue;
      for (const x of csv(await r.text())) {
        if (x.FTHG === '' || x.FTHG == null) continue; const hg = +x.FTHG, ag = +x.FTAG; if (!Number.isFinite(hg) || !Number.isFinite(ag)) continue;
        // pre-match Pinnacle (what the site sees before kick-off); closing as a second check
        const pre = [+x.PSH, +x.PSD, +x.PSA, +x['P>2.5'], +x['P<2.5']], cl = [+x.PSCH, +x.PSCD, +x.PSCA, +x['PC>2.5'], +x['PC<2.5']];
        const one = o => { if (!o.every(v => v > 1)) return null; const [pw, , pl] = nv(o[0], o[1], o[2]), [po] = nv(o[3], o[4]); return fitB(pw, pl, po); };
        const bp = one(pre), bc = one(cl); if (bp == null && bc == null) continue;
        M.push({ l, s, both: hg > 0 && ag > 0, bp: bp != null ? bp : bc, bc: bc != null ? bc : bp, mt: +x.MaxCAH || 0 });
      }
    } catch (_) {}
  }
  const TH = [.50, .55, .58, .60, .62, .64, .65, .66, .68, .70];
  const tab = (rows, key) => { const o = {}; for (const t of TH) { let yh = 0, yn = 0, nh = 0, nn = 0; for (const m of rows) { const b = m[key]; if (b >= t) { yn++; if (m.both) yh++; } if (1 - b >= t) { nn++; if (!m.both) nh++; } } o['예' + Math.round(t * 100)] = { n: yn, rate: yn ? +(yh / yn * 100).toFixed(1) : null }; o['아니오' + Math.round(t * 100)] = { n: nn, rate: nn ? +(nh / nn * 100).toFixed(1) : null }; } return o; };
  // calibration: predicted vs actual by 5% band
  const cal = {}; for (const m of M) { const k = Math.floor(m.bp * 20) / 20; const c = cal[k.toFixed(2)] || (cal[k.toFixed(2)] = [0, 0, 0]); c[0]++; c[1] += m.both ? 1 : 0; c[2] += m.bp; }
  for (const k of Object.keys(cal)) { const c = cal[k]; cal[k] = { n: c[0], actual: +(c[1] / c[0] * 100).toFixed(1), said: +(c[2] / c[0] * 100).toFixed(1) }; }
  const out = { matches: M.length, bttsAll: +(M.filter(m => m.both).length / M.length * 100).toFixed(1),
    pre: tab(M, 'bp'), closing: tab(M, 'bc'), big5pre: tab(M.filter(m => BIG.has(m.l)), 'bp'), season2526pre: tab(M.filter(m => m.s === '2526'), 'bp'), recent2pre: tab(M.filter(m => m.s === '2526' || m.s === '2425'), 'bp'), cal };
  console.log('REPORT ' + JSON.stringify(out));
})();
