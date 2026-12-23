// R1290 (형님 12/23 21:14 "후보 넣기"): 국내 농구 일반승이 베트맨 배당만 있을 때 클로드 경기 분석이 반대편이면 마킹 안 함
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);
const st={r1049Perf:{'260152|고양소노 스카이거너스|대구한국가스공사 페가수스':{d:'2026-12-23',pk:{f:'HANDICAP',ln:3.5,l:'승',p:.58},lu:{ch:true,pk:{f:'HANDICAP',ln:3.5,l:'승',p:.55}}},'260152|A|B':{pk:{f:'TOTAL',ln:160.5,l:'언더'}},'260152|C|D':{pk:{f:'MONEYLINE',l:'패'},lu:{ch:false,pk:{f:'MONEYLINE',l:'승'}}}}};
c.st=st;const side=(h,a)=>{c.m={gmTs:'260152',home:h,away:a};return vm.runInContext('r1290Side(st,m)',c);};
assert.equal(side('고양소노 스카이거너스','대구한국가스공사 페가수스'),'h');assert.equal(side('A','B'),null,'언오버 = no side');assert.equal(side('C','D'),'a','lu without change keeps pk');assert.equal(side('X','Y'),null);
const ok=(pick,p,r1290,league='KBL')=>{c.q={x:{sport:'농구',league,marketFamily:'MONEYLINE',line:null,date:'2026-12-23',r1290},pick,p,pin:null,kind:''};return vm.runInContext('r1125Ok(q)',c);};
assert.equal(ok('패',.62,{s:'h',bo:true}),false,'가스공사 승 vs Claude 소노 side → no mark');
assert.equal(ok('승',.62,{s:'h',bo:true}),true,'same side → mark');
assert.equal(ok('패',.62,{s:null,bo:true}),true,'no side → only 60% bar');
assert.equal(ok('패',.62,{s:'h',bo:false}),true,'overseas price → rule off');
assert.equal(ok('패',.62,{s:'h',bo:true},'WKBL'),false,'WKBL too');
c.q2={x:{sport:'농구',league:'KBL',marketFamily:'HANDICAP',line:-1.5,date:'2026-12-23',r1290:{s:'h',bo:true}},pick:'패',p:.62,pin:null,kind:''};assert.equal(vm.runInContext('r1125Ok(q2)',c),true,'핸디 untouched');
vm.runInContext('R1290.on=false',c);assert.equal(ok('패',.62,{s:'h',bo:true}),true,'undo');
assert.ok(src.includes('/* R1290: a locked 국내 농구 Betman-only 일반승'),'R843 release');
console.log('r1290 ok');
