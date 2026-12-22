// R1266 핸디캡 무승부 30%+ · R1267 복기 → 다음 회차 반영
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
const k=new Date(Date.now()+9*3600e3+4*3600e3).toISOString(),date=k.slice(0,10),time=k.slice(11,16);
const base={gmTs:'260151',date,time,sport:'축구',league:'세리에A',home:'가팀',away:'나팀'};
const ml={...base,no:1,marketFamily:'MONEYLINE',choices:[{label:'승',odds:1.6},{label:'무',odds:3.2},{label:'패',odds:4.5}]},hd={...base,no:2,marketFamily:'HANDICAP',line:-1,choices:[{label:'승',odds:2.9},{label:'무',odds:3.4},{label:'패',odds:1.95}]},half={...hd,no:3,line:-1.5};
c.st={gmTs:'260151',markets:[ml,hd,half],r507Overseas:{books:{}}};c.ml=ml;
run("st.r507Overseas.books[gameSeed(ml)]={ml:[['pinnacle',1.72,3.5,6.2]],tot:[['pinnacle',2,2.0,1.88]]}");
const L=run('r771Draws(st)');console.log(L.map(x=>[x.no,x.p]));assert.deepEqual(Array.from(L,x=>x.no),[2]);assert.ok(L[0].p>=.3&&L[0].p<.36);
run('r1257Step(st,Date.now())');const key=run("r662Key('260151',2,'무')");assert.equal(c.st.r1257[key].line,-1);
for(const [score,want] of [['1:0','hit'],['2:0','miss'],['1:1','miss'],['3:2','hit']])assert.equal(run("resolveOfficialOutcome({score:'"+score+"'},st.markets[1]).outcome")==='무',want==='hit',score);
c.st.r662Res={[key]:{st:'hit'}};const P=run('r1257Pub(st)');assert.equal(P.hd.n,1);assert.equal(P.hd.hit,1);
run("st.r507Overseas.books[gameSeed(ml)].ml=[['pinnacle',1.2,7,15]]");run("st.r507Overseas.books[gameSeed(ml)].tot=[['pinnacle',3.5,1.9,2.0]]");assert.equal(run('r771Draws(st)').length,0,'big favourite passes');
assert.ok(run("r1266P(['pinnacle',6.2,3.5,1.72],['pinnacle',2,2.0,1.88],1)")>.25);assert.equal(run("r1266P(['pinnacle',2,3.4,4],null,-1.5)"),null);
// R1267
const G=[];for(let i=0;i<30;i++)G.push({gmTs:'260150',no:i,date:'2026-12-20',time:'20:00',sport:'축구',league:'EPL',marketFamily:'MONEYLINE',pick:'패',sig:[],ps:.62,hit:i<13});
c.s2={markets:[],settlementLedger:G};const W=run('W1=r971Learn(s2)');assert.equal(W.W.saway.n,30);assert.ok(W.W.saway.adj<0&&W.W.saway.adj>=-.06);assert.equal(W.W.bhome.adj,0);
const q=(g,p)=>run("r971Adj(W1,{gmTs:'"+g+"',sport:'축구',marketFamily:'MONEYLINE'},'"+p+"').adj");assert.equal(q(260151,'패'),0);assert.ok(q(260152,'패')<0);assert.equal(q(260152,'승'),0);
const i=src.indexOf('function r1266Lab(c)'),b=src.slice(i,src.indexOf('function r1257Html(st)',i));assert.ok(!b.includes('`')&&!b.includes('\\'));const f=new Function('r560N',b+';return r1266Lab')(x=>x);
assert.equal(f({fam:'HANDICAP',line:-1,home:'가',away:'나'}).t,'마이너스핸디캡 -1 무승부');assert.ok(f({fam:'HANDICAP',line:1,home:'가',away:'나'}).x.startsWith('나 딱 1골'));console.log('r1266/r1267 ok');
