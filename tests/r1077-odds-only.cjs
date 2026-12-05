// R1077: 배당 정밀분석 is odds only
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const pw=new Function(s.match(/function r1077Pw\(odds\)\{[\s\S]*?return iv\.map\(v=>Math\.pow\(v,k\)\);\}/)[0]+';return r1077Pw;')();
const P=pw([1.55,3.7,4.05]);assert(Math.abs(P.reduce((a,b)=>a+b,0)-1)<1e-6);assert(P[0]>.55&&P[0]<.66);
assert(s.includes("else if(open){/* R1077: odds only */try{content=r1077Odds(m);}"));assert(s.includes("'</small>'+r1077Chip(m)+'</button>'"));
assert(s.includes("r1077Ov:(()=>{try{const o={};for(const x of ms||[])"));
console.log('r1077 ok');
