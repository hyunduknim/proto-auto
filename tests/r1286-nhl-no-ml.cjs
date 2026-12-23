const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(s.includes('const R1286={on:true};'));
assert.ok(s.includes("function r1180Ok(c){if(R1286.on&&c&&c.fam==='MONEYLINE')return false;"));
assert.ok(s.includes("if(R1233.on&&!R1286.on&&cap>0)"));
assert.ok(s.includes("const rl=C.filter(c=>!(R1286.on&&c.fam==='MONEYLINE')&&"));
console.log('r1286 ok');
