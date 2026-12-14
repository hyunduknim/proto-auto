const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('자동마킹.js','utf8');
assert.ok(src.includes('const R1128={on:false,k:2};'),'server 강력추천 off');
assert.ok(src.includes('const R1128={on:false}/* R1147: off */;'),'client 강력추천 off');
assert.ok(src.includes("(()=>{if(!R1128.on)return '';const K=X.lk||{}"),'no row tags');
console.log('r1147 ok');
