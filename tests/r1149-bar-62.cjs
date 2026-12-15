// R1149: per-game picks (🎯 r1116Core, ⭐ r1117Core, server + page copies) need 62%+ (soccer 3-way 일반승 66%+); a chance from
// Betman's own odds only needs 66%+. Records locked under it carry rv 1149 and the page shows a 🆕 새 방식 성적 box.
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', '자동마킹.js'), 'utf8');
const grab = (name, from) => { const i = src.indexOf('function ' + name + '(', from); let d = 0, j = src.indexOf('{', i); for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } } return src.slice(i, j + 1); };
const cst = (name, from) => { const i = src.indexOf('const ' + name + '=', from); return src.slice(i, src.indexOf(';', i) + 1); };
let fail = 0; const ok = (c, m) => { if (!c) { fail++; console.log('FAIL', m); } };
const pageAt = src.indexOf('const INDEX=`');
for (const [tag, from] of [['server', 0], ['page', pageAt]]) {
  const code = ['R1138', 'R1139', 'R1140', 'R1141', 'R1149', 'R1116', 'R1117'].map(n => cst(n, from)).join('') + grab('r1116Core', from) + grab('r1117Core', from) + ';return {r1116Core,r1117Core};';
  const { r1116Core, r1117Core } = new Function(code)();
  const tot = p => ({ f: 'TOTAL', ln: 2.5, ch: [{ l: '언더', o: 1.45 }, { l: '오버', o: 2.4 }], pin: { 언더: p, 오버: 1 - p }, avg: null });
  const ml3 = p => ({ f: 'MONEYLINE', ln: null, ch: [{ l: '승', o: 1.4 }, { l: '무', o: 4 }, { l: '패', o: 6 }], pin: { 승: p, 무: .9 - p, 패: .1 }, avg: null });
  const bet = (a, b) => ({ f: 'MONEYLINE', ln: null, ch: [{ l: '승', o: a }, { l: '패', o: b }], pin: null, avg: null });
  for (const [nm, core] of [['🎯', (s, mk) => r1116Core(s, mk)], ['⭐', (s, mk) => r1117Core(s, mk, null)]]) {
    ok(core('축구', [tot(.61)]).none, tag + nm + ' 61% total skipped');
    ok(!core('축구', [tot(.63)]).none, tag + nm + ' 63% total kept');
    ok(core('축구', [ml3(.65)]).none, tag + nm + ' 65% 3-way ML skipped');
    ok(!core('축구', [ml3(.67)]).none, tag + nm + ' 67% 3-way ML kept');
    // Betman-only 1.35 / 3.0 -> fav chance ~69%; 1.45 / 2.6 -> ~64%
    ok(!core('농구 KBL', [bet(1.35, 3.0)]).none, tag + nm + ' Betman-only 69% kept');
    const r = core('농구 KBL', [bet(1.45, 2.6)]); ok(r.none && r.why === 'p', tag + nm + ' Betman-only 64% skipped (why p)');
    ok(!core('농구 NBA', [{ f: 'MONEYLINE', ln: null, ch: [{ l: '승', o: 1.45 }, { l: '패', o: 2.6 }], pin: { 승: .64, 패: .36 }, avg: null }]).none, tag + nm + ' NBA 64% with Pinnacle kept');
  }
}
ok(/rec\.rv=1149/.test(src) && (src.match(/rec\.rv=1149/g) || []).length === 2, 'both steps stamp rv 1149');
// R1172: the new-method record now sits inside the total box (r1172One), which still uses r1149Box/r1131Tot when R1172 is off.
ok((src.includes("+r1149Box(X,'🎯')+r1131Tot(") && src.includes("+r1149Box(X,'⭐')+r1131Tot(")) || (src.includes("+r1172One(X,S&&S.n,'🎯'") && src.includes("+r1172One(X,S,'⭐'") && src.includes("if(!R1172.on)return r1149Box(X,ic)+r1131Tot(")), 'both record cards show the new box');
ok(/nw:r1149Sum\(B\)/.test(src) && (src.match(/nw:r1149Sum\(B\)/g) || []).length === 2, 'both pubs send nw');
console.log(fail ? 'r1149 FAIL ' + fail : 'r1149 ok'); process.exit(fail ? 1 : 0);
