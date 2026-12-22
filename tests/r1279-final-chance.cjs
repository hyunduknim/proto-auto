// R1279: 👉 최종 픽 옆에 확률
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const a=s.indexOf('const R1279={on:true};'),b=s.slice(a,s.indexOf('function r1278Fill(',a));assert.ok(a>0&&!b.includes('`')&&!b.includes('\\'));
const G={};const F=new Function('state','r1116Pick','r1174Pick','r1207Pick',b+';return {r1279P,r1279Html}')({r841:{posts:[{picks:[{hk:'가',ak:'나',p:.71}]}]}},()=>G.b||{},()=>null,()=>({c:{f:.52}}));
assert.equal(F.r1279P({_nhl:1,home:'가',away:'나'},{k:'h'}),.71);assert.equal(F.r1279P({_nhl:1},{k:'w',p:.6}),.6);G.b={P:{p:.55}};assert.equal(F.r1279P({r554:{ps:.67}},{k:'s'}),.55);assert.equal(F.r1279P({r554:{ps:.571}},{k:'a'}),.571);assert.equal(F.r1279P({},{k:'w',kk:'x'}),.52);assert.equal(F.r1279P({},{pass:1}),null);assert.ok(F.r1279Html({r554:{ps:.571}},{k:'a'}).includes('57%'));console.log('r1279 ok');
