// R1382: the side test record — kinds, value bar, grading box; picks untouched
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const J=x=>JSON.parse(vm.runInContext('JSON.stringify('+x+')??"null"',c));
assert.equal(J("r1382Kind('축구','HANDICAP',-1,'패')"),'축구 플핸');assert.equal(J("r1382Kind('축구','HANDICAP',1,'승')"),'축구 플핸');assert.equal(J("r1382Kind('축구','HANDICAP',-1,'승')"),null);assert.equal(J("r1382Kind('농구','MONEYLINE',null,'승')"),null);assert.equal(J("r1382Kind('축구','MONEYLINE',null,'패')"),null);
c.mk=[{f:'MONEYLINE',ln:null,pin:{'승':.4,'패':.6},ch:[{l:'승',o:2.3},{l:'패',o:1.55}]},{f:'TOTAL',ln:220.5,pin:{'언더':.7,'오버':.3},ch:[{l:'언더',o:1.9},{l:'오버',o:1.9}]}];
assert.equal(J("r1382Best('농구',mk).k"),'농구 원정팀 승');c.mk[0].ch[1].o=1.5;assert.equal(J("r1382Best('농구',mk)"),null,'짠 배당은 뺌');c.mk[0].pin=null;assert.equal(J("r1382Best('농구',mk)"),null,'해외 배당 없으면 뺌');
c.now=Date.parse('2026-12-29T09:27:00+09:00');const M=(o={})=>({gmTs:'260154',no:1,date:'2026-12-29',time:'09:30',sport:'농구',league:'NBA',home:'토론토 랩터스',away:'뉴올리언스 펠리컨스',marketFamily:'MONEYLINE',line:null,choices:[{label:'승',odds:2.1},{label:'패',odds:1.62}],domesticOddsValid:true,r507Overseas:{src:'피나클',probs:{'승':.41,'패':.59}},...o});
c.S={gmTs:'260154',markets:[M()]};J('(r1382Step(S,now),1)');const L=Object.values(c.S.r1382.L);assert.equal(L.length,1,JSON.stringify(c.S.r1382));assert.equal(L[0].leg.pick,'패');
c.S.markets=[M({resultFinal:true,result:'패',resultScoreText:'100:110'})];c.now+=3*36e5;J('(r1382Step(S,now),1)');assert.equal(Object.values(c.S.r1382.L)[0].st,'hit');assert.deepEqual(J('r1382Pub(S).me'),[1,1,1.62]);
console.log('r1382 ok');
