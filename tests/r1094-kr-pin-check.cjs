// R1094: Korean-league Pinnacle number far from the overseas average is replaced by the average
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(s.includes('const R1094={on:true,gap:.08,log:[]};'));
assert.ok(s.includes("if(!pin.has(kk)||(R1094.on&&Math.abs(Number(pin.get(kk))-Number(p))>R1094.gap))"));
assert.ok(s.includes('out.ml.pin=null;for(const g of [out.tot,out.hc])'));
// map logic
const pin=new Map([['1:1:승',.591]]),hlK=new Set(),R1094={on:true,gap:.08,log:[]};const p=.477,kk='1:1:승';
if(!pin.has(kk)||(R1094.on&&Math.abs(Number(pin.get(kk))-Number(p))>R1094.gap)){pin.set(kk,p);hlK.add(kk);}assert.equal(pin.get(kk),.477);
console.log('r1094 ok');
