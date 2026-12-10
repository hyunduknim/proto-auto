const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(s.includes('function r709Cats(sp,H,A,td,ms,REST,ST){'));assert.ok(s.includes('r704Rest(ms,state),state);'));assert.ok(s.includes('const q=f&&f.st5;'));
const py=fs.readFileSync('tools/apifootball/af_soccer.py','utf8');assert.ok(py.includes("budget = [160]")&&py.includes("/fixtures/statistics"));console.log('r1106 ok');
