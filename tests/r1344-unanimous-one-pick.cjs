// R1344 (형님 12/27 "만장일치 일반승이 너무 많다"): one pick per game = the game's final pick, 일반승 60%+
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);
const X=(home,away,sport,fam,line,pick,n,p)=>({k:home+fam+pick,home,away,sport,fam,line,pick,n,p,date:'2026-12-27',time:'10:00'});
c.out=[X('A','B','농구','MONEYLINE',null,'승',3,.594),X('C','D','농구','MONEYLINE',null,'패',2,.672),X('C','D','농구','TOTAL',223.5,'언더',2,.572),
 X('E','F','축구','HANDICAP',2,'승',3,.652),X('E','F','축구','MONEYLINE',null,'패',3,.62),X('G','H','축구','TOTAL',3.5,'언더',2,.60),X('G','H','축구','HANDICAP',2,'승',2,.74),X('I','J','농구','MONEYLINE',null,'승',2,.595),X('K','L','농구','TOTAL',220,'언더',2,.55),X('K','L','농구','TOTAL',220,'오버',3,.52)];
c.st={r1049Perf:{'1|C|D':{d:'2026-12-27',pk:{f:'MONEYLINE',l:'패'}},'1|G|H':{d:'2026-12-27',pk:{f:'HANDICAP',ln:2,l:'승'},lu:{pk:{f:'TOTAL',ln:3.5,l:'언더'}}},'1|E|F':{d:'2026-12-27',pk:{f:'MONEYLINE',l:'패'}}}};
c.mk=new Map([['x',{date:'2026-12-27',time:'10:00',home:'E',away:'F',sport:'축구',marketFamily:'HANDICAP',line:2,marked:true,representativeSelected:true,finalPick:'승'}]]);
const L=vm.runInContext('r1344Keep(st,out,mk)',c).map(x=>x.k).sort();
assert.deepEqual([...L],['CMONEYLINE패','EHANDICAP승','GTOTAL언더','IMONEYLINE승','KTOTAL오버'].sort());console.log('r1344 ok');
