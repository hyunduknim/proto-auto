const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(!s.includes('id="tabUpset"'),'역배 메뉴 완전 삭제');
// R1188 (owner 12/17 21:45 "전에 양팀득점 확률 나왔던데 없어졋네? 확률 높은걸로 만들어줘"): 양팀득점 menu is back
assert.ok(s.includes("<button id=\"tabBtts\" type=\"button\" onclick=\"setView('btts')\">"));assert.ok(s.includes("if(v==='upset')v='marking';"));assert.ok(!s.includes("if(v==='upset'||v==='btts')v='marking';"));
assert.ok(s.includes('⭐ 양팀득점 추천')&&s.includes('function r1188Line(bt)')&&s.includes('r1188:state.r1188||null'));console.log('r1107/r1188 ok');
