// R1092: 일본FA컵 gets Highlightly bookmaker averages
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
const SRC=fs.readFileSync('자동마킹.js','utf8');vm.runInContext(SRC.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
run('gameTimeMs=m=>m.t');run('R1359.on=false');/* off since 12/27: R1359 */
c.ST={r768:{fx:[],hlx:[{id:'1',t:1000,h:'Gamba Osaka',a:'Urawa',ml:[.38,.27,.35],n:40,tot:{'2.5':[.45,20]}},{id:'2',t:1000,h:'Kashima Antlers',a:'Cerezo Osaka',ml:[.68,.2,.12],n:38,tot:{}}]}};
c.M={sport:'축구',league:'일본FA컵',home:'가시마 앤틀러스',away:'세레소 오사카',t:1000};
assert.equal(run('r1092Find(ST,M)').id,'2');
const o={};run('r1092Pack')(c.ST,c.M,o);assert.equal(o.ml.avg.length,3);assert.ok(Math.abs(1/o.ml.avg[0]-.68)<.01);
const o2={};run('r1092Pack')(c.ST,{...c.M,home:'감바 오사카',away:'우라와 레드'},o2);assert.ok(Math.abs(1/o2.tot['2.5'].avg[1]-.45)<.01,'over');
assert.equal(run("r1092Find(ST,{sport:'축구',league:'J1리그',home:'감바 오사카',away:'우라와 레드',t:1000})"),null);
console.log('r1092 ok');
