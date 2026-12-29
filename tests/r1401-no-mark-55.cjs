// R1401 (형님 12/29 18:37 "확률 55이하는 자동마킹 삭제"): 55% or less on the card = no 🎯 mark, the analysis pick stays
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
// the number the server uses is worked out by the same code as the number on the card
const copy=src.slice(src.indexOf('/*R1401-COPY*/')+14,src.indexOf('/*R1401-COPY-END*/')).trim(),page=src.slice(src.indexOf('<script'));for(const f of copy.split('\n'))if(f.trim())assert.ok(src.split(f).length-1>=2,'page and server differ: '+f.slice(0,60));
let now=Date.parse('2026-12-30T08:05:00+09:00');class D extends Date{constructor(...a){a.length?super(...a):super(now);}static now(){return now;}}
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto,Date:D});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);
const G=(no,time,h,p,o={})=>({gmTs:'260154',no,date:'2026-12-30',time,sport:'농구',league:'NBA',home:h,away:h+'2',marketFamily:'TOTAL',line:220.5,choices:[{label:'오버',odds:1.78},{label:'언더',odds:1.78}],status:'발매중',marked:true,representativeSelected:true,finalPick:'언더',finalOdds:1.78,displayGrade:'일반',r507Overseas:{probs:{언더:p,오버:1-p},src:'pinnacle'},...o});
const mk=(...L)=>{c.st={gmTs:'260154',markets:L,r806:{}};return vm.runInContext('r1401Cut(st)',c);},on=i=>c.st.markets[i].marked;
assert.equal(mk(G(1,'10:00','A',.554),G(2,'10:00','B',.555),G(3,'10:00','C',.62)),1);assert.deepEqual([on(0),on(1),on(2)],[false,true,true],'55.4% reads 55 → out, 55.5% reads 56 → marked');
assert.ok(c.st.markets[0].r771Ana&&c.st.markets[0].finalPick==='언더','analysis pick stays');assert.equal(vm.runInContext('representativeGames(st).find(g=>g.home===\'A\').ana',c),true);
assert.equal(mk(G(1,'07:30','A',.5)),0,'started game untouched');
assert.equal(mk(G(1,'10:00','A',.5,{manualOverride:true})),0,'manual mark untouched');
// a kick-off lock of a low pick is let go
c.st={gmTs:'260154',markets:[G(1,'10:00','A',.52,{marked:false,representativeSelected:false,finalPick:null})],r806:{'260154|A|A2':{at:now,id:'1|TOTAL|220.5',marked:true,f:{finalPick:'언더',finalOdds:1.78,marked:true}}}};assert.equal(vm.runInContext('r1401Cut(st)',c),1);assert.equal(c.st.r806['260154|A|A2'],undefined);
// last 10 minutes keep the decision
mk(G(1,'10:00','A',.57));now=Date.parse('2026-12-30T09:52:00+09:00');c.st.markets[0].r507Overseas.probs={언더:.53,오버:.47};assert.equal(vm.runInContext('r1401Cut(st)',c),0);assert.equal(on(0),true);
// before 12/30 08:00 games nothing changes; undo
now=Date.parse('2026-12-30T03:00:00+09:00');assert.equal(mk(G(1,'05:00','A',.4)),0);now=Date.parse('2026-12-30T08:05:00+09:00');vm.runInContext('R1401.on=false',c);assert.equal(mk(G(1,'10:00','A',.4)),0,'undo');
console.log('r1401 ok');process.exit(0);
