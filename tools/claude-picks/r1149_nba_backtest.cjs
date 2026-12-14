// R1149 (owner 12/14 16:23 "축구말고 다른종목도 모의실험 해봐줘"): NBA replay of the per-game rule on ESPN's past scoreboards
// (closing DraftKings / ESPN BET prices). Chance = no-vig price; Betman price simulated with a Betman-sized cut. Read-only.
const CUT = 0.86;
const am = v => { const x = Number(String(v).replace('+', '')); if (!Number.isFinite(x) || x === 0) return null; return x > 0 ? 1 + x / 100 : 1 + 100 / -x; };
const bet = o => Math.floor((1 + (o - 1) * CUT) * 100) / 100;
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function day(d) {
  for (let t = 0; t < 3; t++) {
    try { const r = await fetch('https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard?limit=100&dates=' + d); if (r.ok) return (await r.json()).events || []; } catch (_) {}
    await sleep(800);
  }
  return null;
}
function ymd(t) { return new Date(t).toISOString().slice(0, 10).replace(/-/g, ''); }
function pickOdds(c) {
  const O = (c.odds || [])[0]; if (!O) return null;
  const g = (o, ...p) => p.reduce((a, k) => a && a[k], o);
  const mlH = am(g(O, 'moneyline', 'home', 'close', 'odds') ?? g(O, 'homeTeamOdds', 'moneyLine'));
  const mlA = am(g(O, 'moneyline', 'away', 'close', 'odds') ?? g(O, 'awayTeamOdds', 'moneyLine'));
  let sp = Number(g(O, 'pointSpread', 'home', 'close', 'line') ?? O.spread); // home line
  const spH = am(g(O, 'pointSpread', 'home', 'close', 'odds') ?? g(O, 'homeTeamOdds', 'spreadOdds')), spA = am(g(O, 'pointSpread', 'away', 'close', 'odds') ?? g(O, 'awayTeamOdds', 'spreadOdds'));
  const tot = Number(g(O, 'total', 'over', 'close', 'line')?.toString().replace(/^[ou]/, '') ?? O.overUnder);
  const tO = am(g(O, 'total', 'over', 'close', 'odds') ?? O.overOdds), tU = am(g(O, 'total', 'under', 'close', 'odds') ?? O.underOdds);
  return { mlH, mlA, sp: Number.isFinite(sp) ? sp : null, spH, spA, tot: Number.isFinite(tot) ? tot : null, tO, tU, prov: g(O, 'provider', 'name') };
}
const nv = (a, b) => { const x = 1 / a, y = 1 / b; return [x / (x + y), y / (x + y)]; };
(async () => {
  const ranges = [['2024-10-22', '2025-04-13', '24/25'], ['2025-10-21', '2026-04-12', '25/26'], ['2026-10-20', '2026-12-13', '26/27']];
  const G = []; let sample = null, noOdds = 0;
  for (const [a, b, s] of ranges) {
    for (let t = Date.parse(a); t <= Date.parse(b); t += 864e5) {
      const ev = await day(ymd(t)); if (!ev) continue;
      for (const e of ev) {
        const c = e.competitions && e.competitions[0]; if (!c || !c.status || !c.status.type || !c.status.type.completed) continue;
        const H = c.competitors.find(x => x.homeAway === 'home'), A = c.competitors.find(x => x.homeAway === 'away');
        const hs = Number(H.score), as = Number(A.score); if (!Number.isFinite(hs) || !Number.isFinite(as)) continue;
        if (!sample && c.odds) sample = JSON.stringify(c.odds[0]).slice(0, 900);
        const o = pickOdds(c); if (!o || !o.mlH || !o.mlA) { noOdds++; continue; }
        G.push({ s, d: ymd(t), hs, as, ...o });
      }
      await sleep(120);
    }
  }
  console.log('SAMPLE', sample); console.log('GAMES', G.length, 'noOdds', noOdds);
  // candidates per game: ML fav, spread fav-side (higher no-vig), total (higher no-vig)
  const rows = [];
  for (const g of G) {
    const C = [];
    const [pH, pA] = nv(g.mlH, g.mlA);
    C.push({ f: 'ML', l: '홈승', o: bet(g.mlH), p: pH, hit: g.hs > g.as }); C.push({ f: 'ML', l: '원정승', o: bet(g.mlA), p: pA, hit: g.as > g.hs });
    if (g.sp != null && g.spH && g.spA) { const [a, b] = nv(g.spH, g.spA), m = g.hs + g.sp - g.as; if (m !== 0) { C.push({ f: 'HC', l: 'H' + g.sp, o: bet(g.spH), p: a, hit: m > 0, plus: g.sp > 0 }); C.push({ f: 'HC', l: 'A' + (-g.sp), o: bet(g.spA), p: b, hit: m < 0, plus: g.sp < 0 }); } }
    if (g.tot != null && g.tO && g.tU) { const [a, b] = nv(g.tO, g.tU), T = g.hs + g.as; if (T !== g.tot) { C.push({ f: 'OU', l: 'O', o: bet(g.tO), p: a, hit: T > g.tot }); C.push({ f: 'OU', l: 'U', o: bet(g.tU), p: b, hit: T < g.tot }); } }
    rows.push({ s: g.s, d: g.d, C });
  }
  const rule = (need, minO, maxO = 2.2) => { const R = {}; for (const r of rows) { const ok = r.C.filter(c => c.o >= minO && c.o <= maxO && c.p >= need).sort((a, b) => b.p - a.p); const c = ok[0]; if (!c) continue; const k = r.s; (R[k] = R[k] || { n: 0, h: 0, o: 0, pr: 0, days: new Set(), claim: 0 }); const z = R[k]; z.n++; if (c.hit) { z.h++; z.pr += c.o - 1; } else z.pr -= 1; z.o += c.o; z.claim += c.p; z.days.add(r.d); } return R; };
  const daysBy = {}; for (const r of rows) (daysBy[r.s] = daysBy[r.s] || new Set()).add(r.d);
  const show = (name, R) => { const all = { n: 0, h: 0, pr: 0, o: 0, claim: 0 }; const parts = []; for (const [s, z] of Object.entries(R)) { all.n += z.n; all.h += z.h; all.pr += z.pr; all.o += z.o; all.claim += z.claim; parts.push(s + ' ' + (z.h / z.n * 100).toFixed(1) + '% (' + z.h + '/' + z.n + ', ' + (z.n / daysBy[s].size).toFixed(1) + '/day)'); } console.log('RULE', name, 'ALL', all.n ? (all.h / all.n * 100).toFixed(1) + '%' : '-', all.n, 'claim', all.n ? (all.claim / all.n * 100).toFixed(1) : '-', 'avgO', all.n ? (all.o / all.n).toFixed(2) : '-', 'roi', all.n ? (all.pr / all.n * 100).toFixed(1) + '%' : '-', '|', parts.join(' | ')); };
  for (const need of [.56, .58, .60, .62, .64, .66, .68]) for (const minO of [1.31, 1.40]) show('need' + need + '_min' + minO, rule(need, minO));
  // calibration bands for favourite ML, odds >= 1.31
  const B = {}; for (const r of rows) for (const c of r.C) { if (c.f !== 'ML' || c.o < 1.31 || c.o > 2.2) continue; const b = Math.floor(c.p * 50) / 50; (B[b] = B[b] || { n: 0, h: 0 }); B[b].n++; if (c.hit) B[b].h++; }
  console.log('BANDS', Object.keys(B).sort().map(b => (b * 100).toFixed(0) + '-' + (b * 100 + 2).toFixed(0) + ':' + (B[b].h / B[b].n * 100).toFixed(0) + '%/' + B[b].n).join(' '));
})();
