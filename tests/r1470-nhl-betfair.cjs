// R1470 (형님 12/31 10:09 "진행 다 같이봐"): 하키도 피나클 + 벳페어
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
const ev=(bf)=>({id:'e',home_team:'Boston Bruins',away_team:'Seattle Kraken',commence_time:'2027-01-02T00:30:00Z',bookmakers:[{key:'pinnacle',markets:[{key:'h2h',outcomes:[{name:'Boston Bruins',price:1.33},{name:'Seattle Kraken',price:3.6}]}]},...(bf?[{key:'betfair_ex_eu',markets:bf}]:[])]});
const ml=(h,a)=>[{key:'h2h',outcomes:[{name:'Boston Bruins',price:h},{name:'Seattle Kraken',price:a}]},{key:'h2h_lay',outcomes:[{name:'Boston Bruins',price:9},{name:'Seattle Kraken',price:9}]}];
const mix=(E,C)=>{c.E=E;c.C=C;run('var N=r1470Mix(C,r1470Bf(E))');return run('JSON.stringify([N,C])');};
const C=()=>[{fam:'MONEYLINE',side:'h',pick:'홈승',line:null,odds:1.33,p:.73}];
let r=JSON.parse(mix(ev(ml(1.40,3.45)),C()));assert.equal(r[0],1);const b=r[1][0].bf;assert(Math.abs(b-(1/1.4)/(1/1.4+1/3.45))<1e-9);assert(Math.abs(r[1][0].p-(.73*.7+b*.3))<1e-9,'7:3');
r=JSON.parse(mix(ev(ml(1.60,2.6)),C()));assert.equal(r[1][0].p,r[1][0].bf,'차이가 크면 낮은 쪽');
r=JSON.parse(mix(ev(ml(1.2,2.0)),C()));assert.equal(r[0],0,'거래 적은 배당은 안 씀');assert.equal(r[1][0].p,.73);
r=JSON.parse(mix(ev(null),C()));assert.equal(r[0],0);assert.equal(r[1][0].p,.73);
r=JSON.parse(mix(ev([{key:'totals',outcomes:[{name:'Over',point:5.5,price:1.6},{name:'Under',point:5.5,price:2.6}]},{key:'spreads',outcomes:[{name:'Boston Bruins',point:-1.5,price:2.6},{name:'Seattle Kraken',point:1.5,price:1.6}]}]),[{fam:'TOTAL',pick:'오버',line:5.5,p:.6},{fam:'TOTAL',pick:'오버',line:6.5,p:.4},{fam:'HANDICAP',side:'a',line:1.5,p:.62}]));assert.equal(r[0],2);assert.equal(r[1][1].p,.4);
// R1487: the UK exchange counts, a 핸디 follows Betfair's 일반승, a finished book (1.01/1.01) does not
{const E=ev(null);E.bookmakers.push({key:'betfair_ex_uk',markets:ml(1.40,3.45)});r=JSON.parse(mix(E,[...C(),{fam:'HANDICAP',side:'h',line:-1.5,p:.5},{fam:'TOTAL',pick:'오버',line:5.5,p:.6}]));assert.equal(r[0],2);assert(Math.abs(r[1][0].bf-b)<1e-9);assert(Math.abs(r[1][1].p-(.5+.3*.8*(b-.73)))<1e-9);assert.equal(r[1][2].p,.6);
const Z=ev(null);Z.bookmakers.push({key:'betfair_ex_uk',markets:ml(1.01,1.01)});assert.equal(JSON.parse(mix(Z,C()))[0],0);}
// the whole day: request, picks, record odds
const run2=async()=>{const NOW=Date.parse('2027-01-02T08:20:00+09:00');c.NOW=NOW;run('Date.now=()=>NOW;var Q=[]');c.D=[ev(ml(1.40,3.45))];run("r507Get=async(k,p,q)=>{Q.push(q.bookmakers);return {data:/events$/.test(p)?D:/events/.test(p)?{bookmakers:[]}:D,usage:{remaining:9999}};};r841Settle=async()=>0;r507Opts=()=>({key:'x'});var S={}");await run('r841Refresh(S,{})');const x=run('S').r841Posts[0].picks[0];console.log(JSON.stringify(x));assert.equal(x.fam,'MONEYLINE');assert.equal(x.odds,1.33);assert(x.bf<x.pn&&x.p<=x.pn&&x.p>=x.bf);assert(run('Q').filter(Boolean).every(q=>q==='pinnacle,betfair_ex_eu,betfair_ex_uk,betfair_ex_au'));console.log('ok r1470');};
run2().catch(e=>{console.error(e);process.exit(1);});
