// R1152 (owner 12/14 21:41 "배당분석 1.31배 이하 저배당은 핸디캡 언오버로 변경해달라"): on the 배당분석 screen a game left
// without a pick because its likeliest side pays under 1.31x shows the best 핸디·언오버 side instead. Display only.
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', '자동마킹.js'), 'utf8');
const grab = (name, from) => { const i = src.indexOf('function ' + name + '(', from); let d = 0, j = src.indexOf('{', i); for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } } return src.slice(i, j + 1); };
const cst = (name, from) => { const i = src.indexOf('const ' + name + '=', from); return src.slice(i, src.indexOf(';', i) + 1); };
let fail = 0; const ok = (c, m) => { if (!c) { fail++; console.log('FAIL', m); } };
const pageAt = src.indexOf('const INDEX=`');
ok(src.indexOf('const R1152=') > pageAt, 'R1152 lives in the page only');
const code = ['R1138', 'R1139', 'R1140', 'R1141', 'R1149', 'R1150', 'R1152', 'R1116'].map(n => cst(n, pageAt)).join('') + grab('r1116Core', pageAt) + ';return {r1116Core};';
const { r1116Core } = new Function(code)();
const ml = { f: 'MONEYLINE', ln: null, ch: [{ l: '승', o: 1.13 }, { l: '패', o: 5.5 }], pin: { 승: .74, 패: .26 }, avg: null };
const hc = { f: 'HANDICAP', ln: -8.5, ch: [{ l: '승', o: 1.72 }, { l: '패', o: 1.78 }], pin: { 승: .51, 패: .49 }, avg: null };
const tot = { f: 'TOTAL', ln: 213.5, ch: [{ l: '언더', o: 1.75 }, { l: '오버', o: 1.75 }], pin: { 언더: .48, 오버: .52 }, avg: null };
const P = r1116Core('농구 NBA', [ml, hc, tot]);
ok(P.none && P.why === 'low', 'still no counted pick (low)');
ok(P.alt && P.alt.f === 'TOTAL' && P.alt.l === '오버', 'shows the likeliest 핸디·언오버 side (오버 52%)');
const P2 = r1116Core('농구 NBA', [ml]);
ok(P2.none && !P2.alt, 'no 핸디·언오버 on offer -> nothing to switch to');
// server copy keeps no R1152, so locked records are unchanged
const scode = ['R1138', 'R1139', 'R1140', 'R1141', 'R1149', 'R1150', 'R1116'].map(n => cst(n, 0)).join('') + grab('r1116Core', 0) + ';return {r1116Core};';
ok(!new Function(scode)().r1116Core('농구 NBA', [ml, hc, tot]).alt, 'server copy unchanged');
ok(src.includes("R.P.why==='low'&&R.ac&&R.P.alt"), 'row shows the switched side');
if (fail) process.exit(1); console.log('r1152 ok');
