// R1362 (owner 12/28): 젠토토 결과로는 채점하지 않음
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8'),y=fs.readFileSync(__dirname+'/../.github/workflows/official-settlement-relay.yml','utf8');
assert.ok(/const R1362=\{on:true\};/.test(s)&&s.includes('if(R1362.on)return {source:"CLOUDFLARE_ZENTOTO_PUBLIC_FINAL"')&&s.includes('zentotoRows=!R1362.on&&'));
assert.ok(!/allSettled\(\[zentotoFinished\(\)\]\)/.test(y)&&y.includes('officialResultInfo(ts)'));console.log('r1362 ok');
