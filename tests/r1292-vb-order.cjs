// R1292 (형님 12/23 21:34 "그렇게 내일부터 만들어줘"): 배구 자동마킹 — 세트 핸디 먼저, 일반승은 클로드 분석이 같은 팀일 때만, 언오버는 마킹 안 함
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);
c.st={r1049Perf:{'1|A|B':{pk:{f:'MONEYLINE',l:'승'}},'1|C|D':{pk:{f:'HANDICAP',ln:1.5,l:'승'}},'1|E|F':{pk:{f:'HANDICAP',ln:1.5,l:'패'}},'1|G|H':{pk:{f:'HANDICAP',ln:-1.5,l:'승'}},'1|I|J':{pk:{f:'TOTAL',ln:180.5,l:'오버'}},'1|K|L':{pk:{f:'MONEYLINE',l:'승'},lu:{ch:true,pk:{f:'MONEYLINE',l:'패'}}}}};
const side=(h,a)=>{c.m={gmTs:'1',home:h,away:a};return vm.runInContext('r1292Side(st,m)',c);};
assert.equal(side('A','B'),'h');assert.equal(side('C','D'),null,'plus 핸디 = no side');assert.equal(side('E','F'),'a','home +1.5 패 = away -1.5');assert.equal(side('G','H'),'h');assert.equal(side('I','J'),null);assert.equal(side('K','L'),'a','lu wins');assert.equal(side('X','Y'),null);
const ok=(f,pick,p,r1292,line=null,league='KOVO남')=>{c.q={x:{sport:'배구',league,marketFamily:f,line,date:'2026-12-24',r1292},pick,p,pin:null,kind:''};return vm.runInContext('r1125Ok(q)',c);};
assert.equal(ok('MONEYLINE','승',.60,{s:'h'}),true,'same team');
assert.equal(ok('MONEYLINE','승',.60,{s:'a'}),false,'other team');
assert.equal(ok('MONEYLINE','승',.60,{s:null}),false,'no side');
assert.equal(ok('MONEYLINE','패',.60,undefined,null,'KOVO여'),false,'no analysis yet');
assert.equal(ok('MONEYLINE','승',.56,{s:'h'}),false,'57% bar stays');
assert.equal(ok('HANDICAP','승',.58,{s:null},1.5),true,'세트 핸디 unchanged');
assert.equal(ok('TOTAL','오버',.70,{s:'h'},180.5),false,'언오버 never');
c.q={x:{sport:'농구',league:'KBL',marketFamily:'TOTAL',line:160.5,date:'2026-12-24'},pick:'언더',p:.58,pin:null,kind:''};assert.equal(vm.runInContext('r1125Ok(q)',c),true,'KBL untouched');
assert.ok(src.includes('/* R1292: 배구 — a 세트 핸디 that clears every bar goes ahead of a 일반승 */'));assert.ok(src.includes('/* R1292: a locked 배구 언오버'));
vm.runInContext('R1292.on=false',c);assert.equal(ok('MONEYLINE','승',.60,{s:'a'}),true,'undo');assert.equal(ok('TOTAL','오버',.70,{s:'h'},180.5),true,'undo total');
console.log('r1292 ok');
