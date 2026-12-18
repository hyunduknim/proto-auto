// R1203 (owner 12/18 22:19 "경기분석 피나클배당은 빼줘"): Pinnacle lines leave the 경기분석 cards; picks unchanged.
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const page=s.indexOf('const INDEX=`'),end=s.indexOf('`',page+14);
const inPage=t=>{const i=s.indexOf(t);return i>page&&i<end;};
assert(inPage('const R1203={on:true};'),'page switch');
assert(inPage("(R1203.on?'':r1182Line(m))"),'💰 베트맨 vs 피나클 line off');
assert(inPage("r902Line(st,m,pk.cls,R1203.on)"),'🌍 box without 피나클 row');
assert(inPage("r984Src(st,m,R1203.on)"),'📊 피나클 row off');
assert(inPage("(R1203.on?'':r977Chart(m))"),'🌍 피나클 odds table off');
assert(inPage("(R1203.on&&ms==='피나클'?'':"),'피나클 % under the pick off');
assert(inPage("e(r1203Clean(z[1]))"),'notes cleaned');
const a=s.indexOf('const R1203={on:true};');const seg=s.slice(a-700,a+400);assert(!/`|\$\{|\\/.test(seg),'no template-breaking characters');
const f0=s.indexOf('function r1203Clean');const fn=s.slice(f0,s.indexOf('.trim();}',f0)+9);
const R1203={on:true};const r1203Clean=eval('('+fn+')');
assert.strictEqual(r1203Clean('일반승 니스 1.97 약하게 — 피나클 44%, 클로드 45%'),'일반승 니스 1.97 약하게 — 클로드 45%');
assert.strictEqual(r1203Clean('언오버 3.5 반반 — 피나클 오버 52%'),'언오버 3.5 반반');
assert.strictEqual(r1203Clean('핸디 -1 패 1.65 55% — 차선'),'핸디 -1 패 1.65 55% — 차선');
console.log('r1203 ok');
