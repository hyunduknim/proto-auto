// R1044: 내 조합 saved on the server so another device sees it
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(fs.readFileSync('자동마킹.js','utf8').replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
const store=new Map();c.FAKE={get:async k=>store.get(k),put:async (k,v)=>{store.set(k,structuredClone(v));}};run('MEM.doStorage=FAKE');
(async()=>{const call=async(method,body)=>{c.REQ=new Request('https://x/api/r1044',{method,headers:{'content-type':'application/json'},body:body?JSON.stringify(body):undefined});const r=await run('handleAppInternal(REQ,{},{})');return [r.status,await r.json()];};
let [st,j]=await call('GET');assert.equal(st,200);assert.deepEqual(j.list,[]);
[st,j]=await call('POST',{op:'save',c:{id:'my1',createdAt:'2026-12-28T13:48:00Z',legs:[{gmTs:'260141',no:6344,f:'TOTAL',line:3.5,pick:'언더',odds:1.51,home:'마인츠',away:'우니온',d:'2026-11-28',tm:'23:30',lg:'분데스리'}]}});assert.equal(st,200,JSON.stringify(j));
[st,j]=await call('GET');assert.equal(j.list.length,1);assert.equal(j.list[0].legs[0].pick,'언더');
assert.equal((await call('POST',{op:'save',c:{id:'old1',createdAt:'2026-11-28T13:48:00Z',legs:[{gmTs:'1',no:1}]}}))[1].list.length,1,'R1314: 예전 조합은 다시 안 들어옴');[st,j]=await call('POST',{op:'save',c:{id:'bad id!',legs:[{}]}});assert.equal(st,400);
[st,j]=await call('POST',{op:'del',id:'my1'});assert.equal(j.list.length,0);
console.log('r1044 ok');})().catch(e=>{console.error(e);process.exit(1)});
