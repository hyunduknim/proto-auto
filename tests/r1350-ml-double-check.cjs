// R1350 (형님 12/27 09:59 "내일 아침 회차부터 일반승 자동마킹은 한번 더 검토 … 신중하게"): 일반승은 클로드 분석이 같은 팀이고 🛡 흐름·결장 경고가 없을 때만
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);
const T=Date.parse('2026-12-28T19:00:00+09:00'),OLD=Date.parse('2026-12-27T19:00:00+09:00');
c.st={r1049Perf:{'1|A|B':{pk:{f:'MONEYLINE',l:'승',p:.6},rows:[['🛡 픽 점검','흐름 ✓ · 결장 ✓ · 배당 ⚠']]},'1|C|D':{pk:{f:'HANDICAP',ln:-4.5,l:'승',p:.55},rows:[['🛡 픽 점검','흐름 ⚠ C 최근 3승7패 · 결장 ✓ · 배당 ⚠']]},'1|E|F':{pk:{f:'HANDICAP',ln:1.5,l:'승',p:.58}},'1|G|H':{pk:{f:'TOTAL',ln:160.5,l:'언더'}}}};
const info=(h,a)=>{c.m={gmTs:'1',home:h,away:a};return vm.runInContext('r1350Info(st,m)',c);};
{const a=info('A','B'),b=info('C','D');assert.equal(a.s,'h');assert.equal(a.w,false);assert.equal(b.s,'h');assert.equal(b.w,true);}assert.equal(info('E','F').s,null,'plus 핸디 = no team');assert.equal(info('G','H').s,null);assert.equal(info('X','Y').s,null);
const ok=(pick,r1350,fam='MONEYLINE',league='EPL',sport='축구')=>{c.q={x:{sport,league,marketFamily:fam,line:null,date:'2026-12-28',r1350},pick,p:.70,pin:.7,kind:''};return vm.runInContext('r1125Ok(q)',c);};
assert.equal(ok('승',{s:'h',w:false,t:T}),true,'analysis same team, no warning → mark');
assert.equal(ok('승',{s:'h',w:true,t:T}),false,'흐름/결장 ⚠ → no 일반승');
assert.equal(ok('승',{s:null,w:false,t:T}),false,'no analysis team → no 일반승');
assert.equal(ok('패',{s:'h',w:false,t:T}),false,'other team → no 일반승');
assert.equal(ok('승',{s:null,w:false,t:OLD}),true,'games before 12/28 08:00 stay');
assert.equal(ok('승',{s:null,w:false,t:T},'TOTAL'),true,'언오버 untouched');
assert.equal(ok('승',{s:null,w:false,t:T},'MONEYLINE','NBA','농구'),false,'NBA too');
vm.runInContext('R1350.on=false',c);assert.equal(ok('승',{s:null,w:false,t:T}),true,'undo');
assert.ok(src.includes('/* R1350: a locked 일반승 that Claude'),'R843 release');
console.log('r1350 ok');
