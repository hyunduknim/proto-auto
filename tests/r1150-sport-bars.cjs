// R1150 (owner 12/14 17:23 "1번"): soccer per-game picks 60% (3-way 64%), NBA 56%, other sports 62%, Betman-only 66%.
// (R1149 base:) per-game picks (🎯 r1116Core, ⭐ r1117Core, server + page copies) need 62%+ (soccer 3-way 일반승 66%+); a chance from
// Betman's own odds only needs 66%+. Records locked under it carry rv 1149 and the page shows a 🆕 새 방식 성적 box.
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', '자동마킹.js'), 'utf8');
const grab = (name, from) => { const i = src.indexOf('function ' + name + '(', from); let d = 0, j = src.indexOf('{', i); for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } } return src.slice(i, j + 1); };
const cst = (name, from) => { const i = src.indexOf('const ' + name + '=', from); return src.slice(i, src.indexOf(';', i) + 1); };
let fail = 0; const ok = (c, m) => { if (!c) { fail++; console.log('FAIL', m); } };
const pageAt = src.indexOf('const INDEX=`');
for (const [tag, from] of [['server', 0], ['page', pageAt]]) {
  const code = ['R1138', 'R1139', 'R1140', 'R1141', 'R1149', 'R1150', 'R1116', 'R1117'].map(n => cst(n, from)).join('') + grab('r1116Core', from) + grab('r1117Core', from) + ';return {r1116Core,r1117Core};';
  const { r1116Core, r1117Core } = new Function(code)();
  const tot = p => ({ f: 'TOTAL', ln: 2.5, ch: [{ l: '언더', o: 1.45 }, { l: '오버', o: 2.4 }], pin: { 언더: p, 오버: 1 - p }, avg: null });
  const ml3 = p => ({ f: 'MONEYLINE', ln: null, ch: [{ l: '승', o: 1.4 }, { l: '무', o: 4 }, { l: '패', o: 6 }], pin: { 승: p, 무: .9 - p, 패: .1 }, avg: null });
  const ml2 = p => ({ f: 'MONEYLINE', ln: null, ch: [{ l: '승', o: 1.45 }, { l: '패', o: 2.6 }], pin: { 승: p, 패: 1 - p }, avg: null });
  const bet = (a, b) => ({ f: 'MONEYLINE', ln: null, ch: [{ l: '승', o: a }, { l: '패', o: b }], pin: null, avg: null });
  for (const [nm, core] of [['🎯', (s, mk) => r1116Core(s, mk)], ['⭐', (s, mk) => r1117Core(s, mk, null)]]) {
    const T = tag + nm + ' ';
    ok(!core('축구', [tot(.61)]).none, T + 'soccer 61% total kept');
    ok(core('축구', [tot(.59)]).none, T + 'soccer 59% total skipped');
    ok(!core('축구', [ml3(.65)]).none, T + 'soccer 65% 3-way kept');
    ok(core('축구', [ml3(.63)]).none, T + 'soccer 63% 3-way skipped');
    ok(!core('농구 NBA', [ml2(.57)]).none, T + 'NBA 57% kept');
    ok(core('농구 NBA', [ml2(.55)]).none, T + 'NBA 55% skipped');
    ok(core('농구', [ml2(.61)]).none, T + 'KBL 61% with overseas skipped (62%)');
    ok(!core('농구', [ml2(.63)]).none, T + 'KBL 63% with overseas kept');
    ok(core('배구', [ml2(.61)]).none, T + 'volleyball 61% skipped');
    ok(core('농구', [bet(1.45, 2.6)]).none, T + 'Betman-only 64% skipped (66%)');
    ok(core('축구', [bet(1.45, 2.6)]).none, T + 'soccer Betman-only 64% skipped (66%)');
  }
}
ok((src.match(/const R1150=\{on:true,socP:\.6,socMl:\.64,nbaP:\.56\};/g) || []).length === 2, 'R1150 in server and page');
ok(src.includes('축구 60% (승무패 64%) · NBA 56% · 그 밖 62%'), 'new box says the per-sport bars');
console.log(fail ? 'r1150 FAIL ' + fail : 'r1150 ok'); process.exit(fail ? 1 : 0);
