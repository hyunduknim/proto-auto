// R1205 (owner 12/18 22:31 "기준을 58부터 하자"): 🏀 농구 menu back with NBA picks at Pinnacle 58%+, fixed 1h before tip, settled, own record
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
run('currentRoundMarket=()=>true');
const g={gmTs:'260150',sport:'농구',league:'NBA',date:'2026-12-19',time:'10:00'};
const ml=(home,away,o1,o2,p1,p2,no)=>({...g,home,away,no,marketFamily:'MONEYLINE',choices:[{label:'승',odds:o1},{label:'패',odds:o2}],r507Overseas:{probs:{승:p1,패:p2}}});
c.ST={markets:[ml('보스턴','뉴욕',1.4,2.6,.70,.30,1),{...g,home:'보스턴',away:'뉴욕',no:2,marketFamily:'TOTAL',line:220.5,choices:[{label:'언더',odds:1.7},{label:'오버',odds:1.8}],r507Overseas:{probs:{언더:.5,오버:.5}}},
 ml('LA','덴버',1.75,1.85,.56,.44,3),{...ml('KBL1','KBL2',1.5,2.2,.7,.3,4),league:'KBL',r507Overseas:null},ml('마이애미','올랜도',2.3,1.5,.34,.66,5)]};
let now=Date.parse('2026-12-19T08:30:00+09:00');run('Date.now=()=>'+now);
run('r1205Step(ST,'+now+')');assert.equal(Object.keys(c.ST.r1205.L).length,0,'1시간 전부터 확정');
let P=run('r1205Pub(ST,'+now+')');assert.equal(P.next.length,2,'미리 보기 2픽');assert.equal(P.pass,1,'LA-덴버 56% 패스 (KBL은 대상 아님)');
assert.equal(P.next.map(x=>x.home+x.pick).join(','),'보스턴승,마이애미패');
now=Date.parse('2026-12-19T09:05:00+09:00');run('Date.now=()=>'+now);run('r1205Step(ST,'+now+')');
const L=Object.values(c.ST.r1205.L);assert.equal(L.length,2);assert.ok(L.every(r=>r.p>=.58));
// R1284: round change → same game, other side: not fixed again; a saved copy is not shown
{const mk=c.ST.markets;c.ST.markets=[{...ml('보스턴','뉴욕',2.6,1.4,.30,.70,1),gmTs:'260151'}];run('r1205Step(ST,'+now+')');assert.equal(Object.keys(c.ST.r1205.L).length,2);const o=L.find(r=>r.home==='보스턴');c.ST.r1205.L.dup={...o,gmTs:'260151',pick:'패',lock:'2026-12-19T00:30:00.000Z'};const q=run('r1205Pub(ST,'+now+')');assert.equal(q.list.length,2);assert.equal(q.list.find(x=>x.home==='보스턴').pick,'승');delete c.ST.r1205.L.dup;c.ST.markets=mk;}
P=run('r1205Pub(ST,'+now+')');assert.equal(P.next.length,0);assert.equal(P.list.length,2);
Object.assign(c.ST.markets[0],{resultFinal:true,result:'승',resultScoreText:'110:100'});Object.assign(c.ST.markets[4],{resultFinal:true,result:'승',resultScoreText:'101:99'});
now=Date.parse('2026-12-19T13:00:00+09:00');run('Date.now=()=>'+now);run('r1205Step(ST,'+now+')');P=run('r1205Pub(ST,'+now+')');
assert.equal(P.sum.hit,1);assert.equal(P.sum.miss,1);assert.equal(P.sum.pl,-0.6);
// page side: menu shown, switch on, html renders without template-breaking characters
const page=src.indexOf('const INDEX=`'),end=src.indexOf('`',page+14);const inPage=t=>{const i=src.indexOf(t);return i>page&&i<end;};
assert.ok(inPage('function r1205Html(st)'));assert.ok(inPage('<button id="tabNba" type="button" onclick="setView(\'nba\')">'),'menu button visible');
assert.ok(inPage("if(v==='nba'&&!r1205On())v='marking';"));
const a=src.indexOf('/* R1205 (owner 12/18 22:31 "기준을 58부터 하자"): the 🏀'),b=src.indexOf('/* R912: 🏀 NBA추천',a);const seg=src.slice(a,b);assert.ok(!/`|\$\{|\\/.test(seg),'no template-breaking characters');
const p=vm.createContext({console});vm.runInContext('Date.now=()=>'+now+';'+seg,p);
const h=vm.runInContext('r1205Html',p)({r1205:P});assert.ok(h.includes('🏀 NBA 추천픽'));assert.ok(h.includes('1</b>적중'));assert.ok(h.includes('-0.6만원'));assert.ok(h.includes('보스턴 승'));assert.ok(h.includes('올랜도 승'));
console.log('r1205 ok');
