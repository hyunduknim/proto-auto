// R1472 (owner 12/31 23:49): NBA 일반승도 피나클 70 + 벳페어 30
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
const bk=(k,h,a)=>({key:k,markets:[{key:'h2h',outcomes:[{name:'Pacers',price:h},{name:'Magic',price:a}]}]});
const go=(books,kick='2027-01-01T05:00:00+09:00',league='NBA')=>{const k=Date.parse(kick),mk=(no,f,line,ch)=>({gmTs:270001,no,marketFamily:f,line,sport:'농구',league,home:'H',away:'A',odds:ch,choices:Object.entries(ch).map(([label,odds])=>({label,odds}))});
c.G={key:'g',sport:'농구',league,home:'H',away:'A',kick:k,markets:[mk(1,'MONEYLINE',null,{승:1.55,패:2.09}),mk(2,'HANDICAP',-2.5,{승:1.8,패:1.76})]};c.EV={id:'e',home_team:'Pacers',away_team:'Magic',bookmakers:books};
run("validChoices=m=>m.choices;var S={markets:{},aliases:{}};var R=r507ApplyEvents(S,{sportKey:'b'},[EV],[{match:{sportKey:'b',id:'e',score:1,method:'NAME'},game:G}],{weight:.7},Date.now())");return JSON.parse(run('JSON.stringify([R,S.markets])'));};
const P=bk('pinnacle',1.75,2.18),one=go([P])[1],two=go([P,bk('betfair_ex_eu',1.95,2.02)])[1];
const a=one['270001:1'].probs.승,b=(1/1.95)/(1/1.95+1/2.02);assert(Math.abs(two['270001:1'].probs.승-(a*.7+b*.3))<.0015,'7:3');assert(Math.abs(two['270001:1'].probs.승+two['270001:1'].probs.패-1)<.002);
assert.deepEqual(two['270001:2'].probs,one['270001:2'].probs,'핸디는 피나클 그대로');
assert.deepEqual(go([P,bk('betfair_ex_eu',1.2,1.9)])[1]['270001:1'].probs,one['270001:1'].probs,'거래 적은 배당은 안 씀');
assert.deepEqual(go([P,bk('betfair_ex_eu',1.95,2.02)],'2026-12-31T10:00:00+09:00')[1]['270001:1'].probs,one['270001:1'].probs,'12/31까지는 그대로');
assert.deepEqual(go([P,bk('betfair_ex_eu',1.95,2.02)],undefined,'WNBA')[1]['270001:1'].probs,one['270001:1'].probs,'NBA만');
// card: server and page use the same mix
const M={league:'NBA',date:'2027-01-01',sport:'농구',no:1,home:'H',away:'A',marketRows:[{no:1,marketFamily:'MONEYLINE',line:null,choices:[{label:'승',odds:1.55},{label:'패',odds:2.09}]}],r1079:{ml:{pin:[1.75,null,2.18],avg:[1.95,null,2.02],n:1}}};
const page=c.PG=src.slice(src.lastIndexOf("const R1472={"));c.X={f:'MONEYLINE',ch:[{l:'승',o:1.55,pp:(1/1.75)/(1/1.75+1/2.18),ao:1.95,ap:b},{l:'패',o:2.09,pp:(1/2.18)/(1/1.75+1/2.18),ao:2.02,ap:1-b}]};c.M=M;
for(const where of ['server','page']){if(where==='page')vm.runInContext('var pageRow=(()=>{'+page.slice(0,page.indexOf('\n'))+'\nreturn r1472Row;})()',c);run('var X1=structuredClone(X);X1.ch.forEach(q=>'+(where==='page'?'pageRow':'r1472Row')+'(M,X1,q))');const f=JSON.parse(run('JSON.stringify(X1.ch.map(x=>[x.f,x.fsrc]))'));assert.equal(f[0][1],'피나클·벳페어');assert(Math.abs(f[0][0]-((1/1.75)/(1/1.75+1/2.18)*.7+b*.3))<1e-9);assert(Math.abs(f[0][0]+f[1][0]-1)<1e-9);}
assert.equal(src.split('function r1472Row(').length,3,'서버와 화면 둘 다');console.log('ok r1472');
