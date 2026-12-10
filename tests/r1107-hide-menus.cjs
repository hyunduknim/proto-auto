const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(!s.includes('id="tabUpset"'),'역배 메뉴 완전 삭제');assert.ok(s.includes("onclick=\"setView('btts')\" style=\"display:none\""));assert.ok(s.includes("if(v==='upset'||v==='btts')v='marking';"));console.log('r1107 ok');
