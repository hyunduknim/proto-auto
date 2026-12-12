// R1135: both one-pick cores skip 핸디 and need 65%+ on every market (server and page copies).
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', '자동마킹.js'), 'utf8');
const grab = (name, from) => { const i = src.indexOf('function ' + name + '(', from); let d = 0, j = src.indexOf('{', i); for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } } return [src.slice(i, j + 1), j]; };
const cst = (name, from) => { const i = src.indexOf('const ' + name + '=', from); return src.slice(i, src.indexOf(';', i) + 1); };
let fail = 0; const ok = (c, m) => { if (!c) { fail++; console.log('FAIL', m); } };
const pageAt = src.indexOf('const INDEX=`');
for (const [tag, from] of [['server', 0], ['page', pageAt]]) {
  const r35 = src.indexOf('const R1135=', from); ok(r35 > 0 && (tag === 'server' ? r35 < pageAt : r35 > pageAt), tag + ' R1135 present');
  const code = cst('R1135', from) + cst('R1116', from) + cst('R1117', from) + grab('r1116Core', from)[0] + grab('r1117Core', from)[0] + ';return {r1116Core,r1117Core};';
  const { r1116Core, r1117Core } = new Function(code)();
  const ml = p => ({ f: 'MONEYLINE', ln: null, ch: [{ l: '승', o: 1.45 }, { l: '무', o: 3.8 }, { l: '패', o: 5.5 }], pin: { 승: p, 무: .2, 패: .8 - p }, avg: null });
  const hc = p => ({ f: 'HANDICAP', ln: 1, ch: [{ l: '승', o: 1.42 }, { l: '무', o: 4 }, { l: '패', o: 4.5 }], pin: { 승: p, 무: .2, 패: .8 - p }, avg: null });
  const tot = p => ({ f: 'TOTAL', ln: 2.5, ch: [{ l: '언더', o: 1.48 }, { l: '오버', o: 2.3 }], pin: { 언더: p, 오버: 1 - p }, avg: null });
  for (const [nm, core] of [['🎯', (s, mk) => r1116Core(s, mk)], ['⭐', (s, mk) => r1117Core(s, mk, null)]]) {
    let r = core('축구', [hc(.70)]); ok(r.none, tag + nm + ' handicap 70% skipped');
    r = core('축구', [hc(.70), tot(.66)]); ok(!r.none && r.f === 'TOTAL', tag + nm + ' total 66% taken over handicap');
    r = core('축구', [tot(.63)]); ok(r.none, tag + nm + ' total 63% cut');
    r = core('축구', [ml(.64)]); ok(r.none, tag + nm + ' ML 64% cut');
    r = core('축구', [ml(.66)]); ok(!r.none && r.l === '승', tag + nm + ' ML 66% taken');
    r = core('농구', [{ f: 'HANDICAP', ln: -3.5, ch: [{ l: '승', o: 1.5 }, { l: '패', o: 2.4 }], pin: { 승: .7, 패: .3 }, avg: null }]); ok(r.none, tag + nm + ' basketball handicap skipped');
  }
}
console.log(fail ? 'r1135 FAIL ' + fail : 'r1135 ok'); process.exit(fail ? 1 : 0);
