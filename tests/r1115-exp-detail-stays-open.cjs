const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
const a=s.indexOf('function renderExperiment'),b=s.indexOf('function applyView',a),f=s.slice(a,b);
assert.ok(f.includes("r1115Open=new Map()"),'open boxes are remembered before the rebuild');
assert.ok(f.indexOf('r1115Open.set(')<f.indexOf('host.innerHTML='),'remembered before innerHTML');
assert.ok(f.indexOf('r1115Open.get(')>f.indexOf('host.innerHTML='),'restored after innerHTML');
assert.ok(s.includes('<details class="r1103D">'),'자세히 보기 box still exists');
console.log('r1115 ok');
