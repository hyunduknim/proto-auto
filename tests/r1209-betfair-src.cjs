// R1209 (owner 12/19 00:51 "다른사이트에 벳페어배당추가해줘"): the 🌐 다른 사이트 자료 box lists Betfair's 일반승 odds; display only (no vote change)
const fs=require('fs'),path=require('path'),assert=require('assert');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
function grab(name){const i=src.lastIndexOf('function '+name+'(');assert(i>=0,name);let d=0,j=src.indexOf('{',i);for(let k=j;k<src.length;k++){if(src[k]==='{')d++;else if(src[k]==='}'){d--;if(!d)return src.slice(i,k+1);}}}
const f=new Function(grab('r984Src')+';return r984Src;');
const r984Src=f.call(null);
global.r560N=x=>String(x);global.r898Of=()=>null;
const m={gmTs:'260150',no:1,home:'라이프치히',away:'도르트문트',date:'2026-12-20',sport:'축구',marketFamily:'MONEYLINE',r507Probs:{'승':.45,'무':.25,'패':.30},r555:{home:{n:5,w:3,d:1,l:1},away:{n:5,w:2,d:1,l:2}}};
const st={markingGames:[],r750:[{h:'라이프치히',a:'도르트문트',d:'2026-12-20',ml:[['피나클',2.2,3.9,3.3],['벳페어',2.24,4.0,3.35]]}]};
const h=r984Src(st,m);
assert(h.includes('벳페어 · 해외 배당 (일반승)'),'row');assert(h.includes('라이프치히 2.24배 · 무 4.00배 · 도르트문트 3.35배'),'odds');
const st0={markingGames:[],r750:[]};const h0=r984Src(st0,m);
const cnt=x=>(x.match(/(\d+)곳 중/)||[])[1];assert.strictEqual(cnt(h),cnt(h0),'🤝 count unchanged');
assert(!h0.includes('벳페어'),'no row without Betfair odds');
console.log('r1209 ok');
