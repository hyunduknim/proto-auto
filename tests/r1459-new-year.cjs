// R1459 (형님 12/31 00:18 "내일 24시부터 모든기록만 전체초기화" → 00:25 "1월1일 08시 1회차 시작되는 날부터")
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
const S=run('createState()');c.S=S;const row=(gm,no,date,hit,o=1.7)=>({gmTs:gm,no,date,time:'10:00',sport:'축구',league:'EPL',home:'A'+no,away:'B'+no,market:'언더오버',marketFamily:'TOTAL',line:2.5,pick:'언더',odds:o,hit,settlementStatus:hit?'적중':'낙첨',resultScoreText:'1:0',displayGrade:'일반',ps:.6});
const leg=(gm,no,date,st)=>({gmTs:gm,date,time:'10:00',sport:'축구',league:'EPL',home:'H'+no,away:'W'+no,n:{st,leg:{gmTs:gm,no,pick:'언더',marketFamily:'TOTAL',line:2.5,odds:1.7}}});
S.gmTs='260155';S.round=155;S.settlementLedger=[row('260154',1,'2026-12-30',true),row('260155',2,'2026-12-31',false),row('260155',3,'2027-01-01',true)];
S.r834K={u:{'260155:2:언더':{o:1.7,sp:'축구'}},p:{'260155:2:언더':1.7},c:{},a:{},r1076:{n:1}};S.r662Res={'260155:2:언더':{st:'hit'},'270001:5:언더':{st:'miss'}};
S.r1117={L:{a:leg('260155',2,'2026-12-31','hit'),w:leg('260155',9,'2027-01-01',undefined)}};S.r1116={L:{a:{...leg('260155',2,'2026-12-31','miss')}}};S.r1205={L:{a:{gmTs:'260155',date:'2026-12-31',time:'10:00',home:'a',away:'b',fam:'TOTAL',pick:'언더',odds:1.7,st:'hit'}}};
S.r841Posts=[{id:'nhl-2026-12-31',day:'2026-12-31',at:'x',games:1,picks:[{hk:'a',ak:'b',fam:'TOTAL',pick:'언더',line:6.5,odds:1.4,p:70,st:'hit',t:1}]}];
S.r1255={k:{t:Date.parse('2026-12-30T01:00:00Z'),st:'hit',o:1.4}};S.r1188={hit:22,miss:14,since:'2026-12-17'};S.r732Combos={list:[{id:'o',status:'hit',counted:1,countedN:1,type:'x2',legs:[{gmTs:'260155',date:'2026-12-31'}]}],tally:{hit:3,miss:7,void:0},tallyN:{hit:3,miss:7,void:0},tallyT:{x2:{hit:3,miss:5,void:0}}};
S.r557Calib={seen:[],prob:{},grade:{일반:{n:100,hits:60,sumP:60}},family:{},voids:0,roiBack:1,oldBack:{n:0},lgBack:1};
const view=t=>{c.NOW=Date.parse(t);run('Date.now=()=>NOW');run('r1459Step(S)');const p=run('JSON.stringify(publicState(S))');return JSON.parse(p);};
const rec=p=>({calib:p.r557Calibration.total.n,led:p.r691.n,past:p.pastGames.length,una:p.r903.all.n,hkUna:p.r903.hk&&p.r903.hk.n||0,pin:p.r760.all.n,ana:p.r1117.sum.n,pend:p.r1117.pend,perf:p.r1116.sum.n.n,nba:p.r1205.sum.n,nhl:p.r841.all.n,btts:p.r1188.hit,combo:p.r732Combos.tally.hit+p.r732Combos.tally.miss,cl:p.r732Combos.list.length});
const raw=JSON.stringify(S.settlementLedger),a=rec(view('2026-12-31T18:59:00+09:00')),b=rec(view('2026-12-31T19:20:30+09:00'));console.log(a,b);
assert.equal(a.calib,100);assert.equal(a.nhl,1);assert.equal(a.combo,10);assert.ok(a.led>=3&&a.una===1&&a.pin===1&&a.btts===22);
for(const [k,v] of Object.entries(b))if(k!=='pend')assert.equal(v,0,k);assert.equal(b.pend,1);run('R1459.ana=false');S.updatedAt='b';{const q=rec(view('2026-12-31T19:21:00+09:00'));assert.equal(q.ana,1,'되살리기');assert.equal(q.perf,1);}run('R1459.ana=true');S.updatedAt='c';
assert.equal(JSON.stringify(S.settlementLedger),raw,'nothing is deleted');assert.equal(S.r557Calib.grade.일반.n,100);
S.gmTs='270001';S.round=1;S.settlementLedger.push(row('270001',5,'2027-01-01',true));S.r834K.u['270001:5:언더']={o:1.7,sp:'축구'};S.r1117.L.n=leg('270001',5,'2027-01-01','hit');S.r841Posts.unshift({...S.r841Posts[0],id:'nhl-2027-01-01',day:'2027-01-01'});S.r732Combos.list.push({id:'n',status:'miss',counted:1,type:'x2',legs:[{gmTs:'270001',date:'2027-01-01'}]});
const d=rec(view('2027-01-01T20:00:00+09:00'));console.log(d);assert.equal(d.led,1);assert.equal(d.una,1);assert.equal(d.ana,1);assert.equal(d.nhl,1);assert.equal(d.combo,1);
run('R1459.on=false');const z=rec(view('2027-01-01T20:01:00+09:00'));assert.equal(z.calib,100);assert.equal(z.nhl,2);console.log('ok r1459');
if(process.env.OUT){run('R1459.on=true');S.gmTs='260155';S.settlementLedger.pop();delete S.r834K.u['270001:5:언더'];delete S.r1117.L.n;S.r841Posts.shift();S.r732Combos.list.pop();delete S.r732Combos.y27;fs.writeFileSync(process.env.OUT,JSON.stringify(view('2027-01-01T08:02:00+09:00')));}
// tonight's 1회차 game counts, a 155회차 game does not
run('R1459.on=true');c.NOW=Date.parse('2026-12-31T23:59:00+09:00');assert.equal(run("r1459New({gmTs:'270001',date:'2026-12-31',time:'21:30'})"),true);assert.equal(run("r1459New({gmTs:'260155',date:'2026-12-31',time:'21:30'})"),false);
