// R1289 (형님 12/23 21:03 "확률을 올려줘 빼지말고"): 국내 농구(KBL·WKBL) 일반승 자동마킹은 60% 이상만
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);
const ok=(league,f,pick,p,line=null,sport='농구',pin=null)=>{c.q={x:{sport,league,marketFamily:f,line,date:'2026-12-23'},pick,p,pin,kind:''};return vm.runInContext('r1125Ok(q)',c);};
assert.equal(ok('KBL','MONEYLINE','패',.582),false,'today 58% now blocked');
assert.equal(ok('KBL','MONEYLINE','승',.59),false);assert.equal(ok('KBL','MONEYLINE','승',.60),true);assert.equal(ok('KBL','MONEYLINE','승',.65),true);
assert.equal(ok('WKBL','MONEYLINE','승',.59,null,'농구',.59),false);
assert.equal(ok('KBL','HANDICAP','승',.58,-1.5),true,'KBL 핸디 keeps 57%');assert.equal(ok('KBL','TOTAL','언더',.58,165.5),true,'KBL 언오버 keeps 57%');
assert.equal(ok('KOVO남','HANDICAP','승',.58,1.5,'배구'),true,'volleyball 세트 핸디 keeps 57% (일반승 follows R1292)');
vm.runInContext('R1289.on=false',c);assert.equal(ok('KBL','MONEYLINE','패',.582),true,'undo');
console.log('r1289 ok');
