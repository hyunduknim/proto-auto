// R1138: per-game picks (🎯 r1116Core, ⭐ r1117Core, server + page copies) skip 2-goal handicaps and basketball.
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', '자동마킹.js'), 'utf8');
const grab = (name, from) => { const i = src.indexOf('function ' + name + '(', from); let d = 0, j = src.indexOf('{', i); for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } } return src.slice(i, j + 1); };
const cst = (name, from) => { const i = src.indexOf('const ' + name + '=', from); return src.slice(i, src.indexOf(';', i) + 1); };
let fail = 0; const ok = (c, m) => { if (!c) { fail++; console.log('FAIL', m); } };
const pageAt = src.indexOf('const INDEX=`');
for (const [tag, from] of [['server', 0], ['page', pageAt]]) {
  const code = cst('R1138', from) + cst('R1116', from) + cst('R1117', from) + grab('r1116Core', from) + grab('r1117Core', from) + grab('r1138Sp', from) + ';return {r1116Core,r1117Core,r1138Sp};';
  const { r1116Core, r1117Core, r1138Sp: sp } = new Function(code)();
  const hc = (ln, p) => ({ f: 'HANDICAP', ln, ch: [{ l: '승', o: 4.5 }, { l: '무', o: 4 }, { l: '패', o: 1.45 }], pin: { 승: .8 - p, 무: .2, 패: p }, avg: null });
  const ml = p => ({ f: 'MONEYLINE', ln: null, ch: [{ l: '승', o: 1.45 }, { l: '패', o: 2.6 }], pin: { 승: p, 패: 1 - p }, avg: null });
  for (const [nm, core] of [['🎯', (s, mk) => r1116Core(s, mk)], ['⭐', (s, mk) => r1117Core(s, mk, null)]]) {
    let r = core('축구', [hc(-2, .66)]); ok(r.none, tag + nm + ' 2-goal handicap skipped');
    r = core('축구', [hc(2, .66)]); ok(r.none, tag + nm + ' +2 handicap skipped');
    r = core('축구', [hc(-1, .66)]); ok(!r.none && r.f === 'HANDICAP', tag + nm + ' 1-goal handicap kept');
    r = core('농구', [ml(.7)]); ok(r.none && r.why === 'sport', tag + nm + ' basketball skipped');
    r = core(sp({ sport: '농구', league: 'NBA' }), [ml(.7)]); ok(!r.none, tag + nm + ' NBA kept');
    r = core(sp({ sport: '농구', league: 'KBL' }), [ml(.7)]); ok(r.none, tag + nm + ' KBL skipped');
    r = core('배구', [ml(.7)]); ok(!r.none, tag + nm + ' volleyball kept');
  }
}
console.log(fail ? 'r1138 FAIL ' + fail : 'r1138 ok'); process.exit(fail ? 1 : 0);
