// R1255 (owner 12/22 07:27): 오늘의 BEST·만장일치 전 종목 + 하키
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
const how=(a,b,d)=>({how:[['일반승',a],['핸디',b],['언오버',d]]});c.S=(v,x)=>{c.v=v;c.x=x;return run('r1255Say(v,x)');};
const g={hk:'밴쿠버',ak:'유타'};
assert.equal(c.S(how('유타 71% — 밴쿠버 약함','유타 -1.5 — 45~48%로 반반','6.5 오버 아주 조금 — 6.6골'),{...g,fam:'MONEYLINE',side:'a'}).p,.71);
assert.equal(c.S(how('반반 — x','비추','5.5'),{...g,fam:'MONEYLINE',side:'a'}),null);
assert.ok(c.S(how('','','5.5 오버 조금 — 5.9골'),{...g,fam:'TOTAL',pick:'오버',line:5}));
assert.equal(c.S(how('','','6.5 반반, 언더 조금 — x'),{...g,fam:'TOTAL',pick:'언더',line:7.5}),null);
assert.equal(c.S(how('','','6.5 언더 조금 — x'),{...g,fam:'TOTAL',pick:'언더',line:5.5}),null);
assert.equal(c.S(how('','','6.5 언더 조금 — x'),{...g,fam:'TOTAL',pick:'오버',line:5}),null);
assert.ok(c.S(how('반반','밴쿠버 -1.5 비추 — 35%',''),{...g,fam:'HANDICAP',side:'a',line:1.5}));
const now=Date.now(),day=new Date(now+9*3600e3).toISOString().slice(0,10);
c.st={r841Posts:[{day,picks:[{...g,t:now+3600e3,fam:'HANDICAP',side:'a',pick:'원정 +1.5',line:1.5,odds:1.4,p:.7}]}],r1049Perf:{'000000|밴쿠버|유타':{d:day,...how('유타 60% — x','','')}}};
run('r1255Step(st,Date.now())');let P=run('r1255Pub(st,Date.now())');assert.equal(P.list.length,1);assert.equal(P.list[0].pick,'패');assert.equal(P.list[0].line,-1.5);assert.equal(P.rec,null);
c.st.r841Posts[0].picks[0].st='hit';run('r1255Step(st,Date.now())');P=run('r1255Pub(st,Date.now())');assert.equal(P.list.length,0);assert.equal(P.rec.hit,1);assert.equal(P.rec.roi,40);
const i=src.indexOf('const R1255={on:true,per:3};'),j=src.indexOf('/* R1113 (owner 12/11',i);assert.ok(i>0&&!src.slice(i,j).includes('\\'));console.log('r1255 ok');
