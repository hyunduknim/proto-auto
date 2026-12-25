// R1293 (형님 12/23 21:51 "국내농구는 이번달 올패스 배구만 하는걸로")
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);
const off=(league,date)=>{c.m={league,date};return vm.runInContext('r1293Off(m)',c);};
assert.equal(off('KBL','2026-12-24'),true);assert.equal(off('WKBL','2026-12-31'),true);assert.equal(off('KBL','2026-12-23'),false,'tonight keeps its record');assert.equal(off('KBL','2027-01-01'),false,'back on 1/1');
for(const l of ['KOVO남','KOVO여','NBA','남농EASL','EPL'])assert.equal(off(l,'2026-12-25'),false,l);
// R1305 (형님 12/25 00:36): 12/25 alone is open again for KBL·WKBL
assert.equal(off('KBL','2026-12-25'),false);assert.equal(off('WKBL','2026-12-25'),false);assert.equal(off('KBL','2026-12-26'),false);assert.equal(off('WKBL','2026-12-26'),false);for(const d of ['2026-12-27','2026-12-28','2026-12-29','2026-12-30','2026-12-31'])assert.equal(off('KBL',d)||off('WKBL',d),false,d);assert.equal(off('KBL','2026-12-24'),true);
vm.runInContext('R1293.ex=null',c);
const d=new Date(Date.now()+30*3600e3).toISOString().slice(0,10);vm.runInContext("R1293.to='2099-12-31';R1293.from='2000-01-01'",c);
const mk=(no,league,sport,h,a)=>({gmTs:'260152',no,date:d,time:'19:00',sport,league,home:h,away:a,marketFamily:'MONEYLINE',choices:[{label:'승',odds:1.5},{label:'패',odds:2.2}]});
c.st={gmTs:'260152',markets:[mk(1,'KBL','농구','가','나'),mk(2,'KOVO남','배구','다','라')]};assert.deepEqual(vm.runInContext("r662Slate(st,72).map(g=>g.lg).join()",c),'KOVO남');
for(const f of ['r1116Step','r1117Step','r1201Step','r1037Step']){const i=src.indexOf('function '+f+'(');assert.ok(src.slice(i,i+1500).includes('!r1293Off(m)&&currentRoundMarket'),f);}
assert.ok(src.includes('function r1181Ok(x){if(typeof r1293Off===\'function\'&&r1293Off(x))return false;'));
console.log('r1293 ok');
