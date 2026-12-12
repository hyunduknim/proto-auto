// R1135 + R1137: the 65% / no-handicap bar is only for choosing the ⭐·🎯 record-box games (r1129Step, r1132Plan).
// The cores themselves (per-game ⚖️ recommendation and per-game frozen pick) keep the R1116/R1117 rule.
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', '자동마킹.js'), 'utf8');
const grab = (name, from) => { const i = src.indexOf('function ' + name + '(', from); let d = 0, j = src.indexOf('{', i); for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } } return [src.slice(i, j + 1), j]; };
const cst = (name, from) => { const i = src.indexOf('const ' + name + '=', from); return src.slice(i, src.indexOf(';', i) + 1); };
let fail = 0; const ok = (c, m) => { if (!c) { fail++; console.log('FAIL', m); } };
const pageAt = src.indexOf('const INDEX=`');
for (const [tag, from] of [['server', 0], ['page', pageAt]]) {
  const code = cst('R1135', from) + cst('R1116', from) + cst('R1117', from) + grab('r1135Ok', from)[0] + grab('r1116Core', from)[0] + grab('r1117Core', from)[0] + ';return {r1135Ok,r1116Core,r1117Core};';
  const { r1135Ok, r1116Core, r1117Core } = new Function(code)();
  const hc = p => ({ f: 'HANDICAP', ln: -1, ch: [{ l: '승', o: 1.42 }, { l: '무', o: 4 }, { l: '패', o: 4.5 }], pin: { 승: p, 무: .2, 패: .8 - p }, avg: null });
  const tot = p => ({ f: 'TOTAL', ln: 2.5, ch: [{ l: '언더', o: 1.48 }, { l: '오버', o: 2.3 }], pin: { 언더: p, 오버: 1 - p }, avg: null });
  for (const [nm, core] of [['🎯', (s, mk) => r1116Core(s, mk)], ['⭐', (s, mk) => r1117Core(s, mk, null)]]) {
    let r = core('축구', [hc(.70)]); ok(!r.none && r.f === 'HANDICAP', tag + nm + ' core keeps handicap 70% (game card shows it)');
    r = core('축구', [tot(.60)]); ok(!r.none && r.f === 'TOTAL', tag + nm + ' core keeps total 60%');
  }
  ok(!r1135Ok('HANDICAP', .8), tag + ' box skips handicap');
  ok(!r1135Ok('TOTAL', .64), tag + ' box cuts 64%');
  ok(r1135Ok('TOTAL', .65) && r1135Ok('MONEYLINE', .7), tag + ' box takes 65%+ non-handicap');
}
const step = grab('r1129Step', 0)[0], plan = grab('r1132Plan', 0)[0];
ok((step.match(/r1135Ok\(/g) || []).length === 4, 'r1129Step uses r1135Ok in both boxes and both candidate counts');
ok((plan.match(/r1135Ok\(/g) || []).length === 2, 'r1132Plan uses r1135Ok for both plans');
ok(!/R1135\.minP/.test(grab('r1116Core', 0)[0] + grab('r1117Core', 0)[0]), 'cores no longer read R1135');
console.log(fail ? 'r1135 FAIL ' + fail : 'r1135 ok'); process.exit(fail ? 1 : 0);
