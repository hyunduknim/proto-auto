// R1465 (형님 12/31 07:41 "경기종료후 적중 낙첨표시 하고") · R1466 ("내일부터 아침경기 저녁경기 새벽경기 다 만들어줘")
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c),J=x=>JSON.parse(run('JSON.stringify('+x+')'));
run('R1476.on=false');/* the order and the five places are checked with every chance in; the 55% cut has its own test (r1476) */
run(`CH={};r1401P=(s,ms,y,l)=>CH[y.home]??null;
mk=(no,d,h,sp,lg,home,f,ln,l,o)=>({gmTs:'260155',sourceRound:155,no,date:d,time:h,sport:sp,league:lg,home,away:'상대'+no,marketFamily:f,line:ln,choices:f==='TOTAL'?[{label:'언더',odds:l==='언더'?o:2.1},{label:'오버',odds:l==='오버'?o:2.1}]:sp==='축구'?[{label:'승',odds:l==='승'?o:4.5},{label:'무',odds:4.2},{label:'패',odds:l==='패'?o:4.5}]:[{label:'승',odds:l==='승'?o:2.5},{label:'패',odds:l==='패'?o:2.5}]});
KT=(d,h)=>Date.parse(d+'T00:00:00+09:00')+h*3600e3;NOW=0;started=m=>gameTimeMs(m)<=NOW;
ST=createState();ST.round=155;ST.gmTs='260155';ST.r1049Perf={};ST.markets=[];ST.r841Posts=[];
G=(no,d,h,sp,lg,home,f,ln,l,o,p)=>{CH[home]=p;ST.r1049Perf['260155|'+home+'|상대'+no]={d,pk:{f,l,ln,p}};ST.markets.push(mk(no,d,h,sp,lg,home,f,ln,l,o));};
go=(d,h)=>{NOW=KT(d,h);r1465Step(ST,NOW);return ST.r1465;};fin=(no,r,sc)=>{const m=ST.markets.find(z=>z.no===no);m.resultFinal=true;m.result=r;m.resultScoreText=sc;};D='2026-12-31';`);
/* 12/31: one list of five. Two begin at nine, the sixth game never gets in by an earlier one ending */
run(`G(1,D,'09:00','농구','NBA','가','MONEYLINE',null,'승',1.4,.7);G(2,D,'09:00','농구','NBA','나','TOTAL',220.5,'언더',1.7,.55);G(3,D,'11:00','농구','NBA','다','HANDICAP',-3.5,'패',1.7,.62);G(4,D,'12:00','농구','NBA','라','MONEYLINE',null,'패',1.5,.6);G(5,D,'19:00','배구','KOVO남','마','MONEYLINE',null,'승',1.5,.52);G(6,D,'20:00','축구','EPL','바','HANDICAP',2,'승',1.4,.51);
ST.r841Posts=[{day:D,picks:[{t:KT(D,9.17),hk:'플로리다',ak:'버펄로',fam:'TOTAL',side:null,pick:'오버',line:5.5,odds:1.57,p:.613}]}];ST.r1049Perf['000000|플로리다|버펄로']={d:D,t:new Date(KT(D,9)).toISOString()};go(D,8)`);
const O=()=>J('Object.values(ST.r1465.O).map(e=>e.h)'),L=()=>J('Object.values(ST.r1465.L)');
assert.deepEqual(O(),['가','다','플로리다','라','나']);assert.equal(L().length,0);
run(`go(D,9.02)`);assert.deepEqual(L().map(e=>e.h).sort(),['가','나','플로리다'],'하키는 화면에 적힌 시각에 시작');assert.deepEqual(O(),['다','라'],'자리는 다섯뿐');
run(`CH['바']=.9;fin(1,'승','110:98');fin(2,'오버','120:118');go(D,11.6)`);assert.deepEqual(L().filter(e=>e.st).map(e=>[e.h,e.st,e.sc]),[['가','hit','110:98'],['나','miss','120:118']]);assert.deepEqual(O(),['바'],'남은 한 자리는 그때 가장 높은 경기, 끝난 경기는 그대로');
/* the pick stays as it stood at the start; hockey by its own score */
run(`ST.r1049Perf['260155|다|상대3'].pk.l='승';ST.r841Posts[0].picks[0].st='hit';ST.r841Posts[0].picks[0].score='3:2';go(D,12.1)`);{const l=L();assert.equal(l.find(e=>e.h==='다').l,'패');assert.equal(l.find(e=>e.h==='플로리다').st,'miss','3:2는 5골, 오버 5.5 낙첨');}
run(`fin(3,'x','1:1');ST.markets.find(z=>z.no===3).settlementType='VOID';go(D,20.1)`);assert.equal(L().find(e=>e.h==='다').st,'void');assert.equal(L().length,5);assert.equal(O().length,0);
let P=J('r1465Pub(ST,NOW)');assert.deepEqual(P.C,{hit:0,miss:0,void:0},'12/31은 새 성적에 안 셈');assert.ok(P.L.every(e=>!e.leg&&!e.hk)&&P.L.find(e=>e.h==='플로리다').nh);
/* a game nobody analysed is left out; a game moved to a later hour is not started */
run(`ST.markets.push(mk(9,'2027-01-01','14:00','농구','KBL','무분석','MONEYLINE',null,'승',1.4));CH['무분석']=.9;
for(const [i,h] of ['00:30','05:59','06:00','12:59','13:00','23:30'].entries())G(20+i,'2027-01-01',h,'농구','KBL','새'+i,'MONEYLINE',null,'승',1.5,.6);go(D,23)`);
assert.deepEqual(J('Object.values(ST.r1465.O).map(e=>e.sl.slice(-1)+e.h).sort()'),['e새4','e새5','m새2','m새3','n새0','n새1']);
run(`ST.markets.find(z=>z.no===20).time='02:00';go('2027-01-01',.6)`);assert.ok(!L().some(e=>e.h==='새0'));run(`go('2027-01-01',2.1);fin(20,'승','80:70');go('2027-01-01',4)`);P=J('r1465Pub(ST,NOW)');assert.deepEqual(P.C,{hit:1,miss:0,void:0});assert.equal(run('ST.r1465Err'),undefined);
run(`R1465.on=false`);assert.equal(run('r1465Pub(ST,NOW)'),null);
/* page: which parts, in which order */
const a=src.indexOf('const R1465C={on:true}'),b=src.indexOf('function r1463Go(k){'),pg=new Function('state','location','R1463',src.slice(a,b)+';return {r1465Parts,r1463List,r1465Slot,R1466C,R1467C,set:f=>{r1463All=f;}};');const st={r1465:null},X=pg(st,{hash:''},{n:5}),T=(d,h)=>Date.parse(d+'T00:00:00+09:00')+h*3600e3,ids=(d,h)=>X.r1465Parts(T(d,h)).map(x=>x[0].slice(5));
assert.deepEqual(ids('2026-12-31',8),['12-31|d']);assert.deepEqual(ids('2026-12-31',18.1),['12-31|d','01-01|n']);assert.deepEqual(ids('2027-01-01',3),['01-01|n','01-01|m','01-01|e','12-31|d']);assert.deepEqual(ids('2027-01-01',12),['01-01|n','01-01|m','01-01|e']);assert.deepEqual(ids('2027-01-05',19),['01-05|n','01-05|m','01-05|e','01-06|n']);assert.deepEqual(ids('2027-01-06',2),['01-06|n','01-06|m','01-06|e','01-05|e']);
/* R1467 (형님 12/31 07:54): Saturday and Sunday have 국내 낮경기 and 저녁 해외축구 in place of 낮·저녁; weekdays do not */
assert.deepEqual(ids('2027-01-02',19),['01-02|n','01-02|m','01-02|k','01-02|s','01-03|n']);assert.deepEqual(ids('2027-01-03',2),['01-03|n','01-03|m','01-03|k','01-03|s','01-02|k','01-02|s']);assert.deepEqual(ids('2027-01-04',2),['01-04|n','01-04|m','01-04|e','01-03|k','01-03|s']);
for(const f of [(...x)=>run('r1465Slot('+x.map(z=>JSON.stringify(z)).join()+')'),X.r1465Slot]){const q=(d,h,l,s)=>f(T(d,h),l,s).slice(-1),w='2027-01-02';assert.deepEqual([q(w,14,'KBL','농구'),q(w,19,'KOVO여','배구'),q(w,16,'A리그','축구'),q(w,21.5,'EPL','축구'),q(w,16,'남농EASL','농구'),q(w,20,'남농EASL','농구'),q(w,12,'KBL','농구'),q(w,3,'EPL','축구'),q('2027-01-03',14,'WKBL','농구'),q('2027-01-04',19,'KBL','농구'),q('2027-01-01',21,'EPL','축구')],['k','k','s','s','k','s','m','n','k','e','e']);}
X.R1467C.on=false;assert.deepEqual(ids('2027-01-02',12),['01-02|n','01-02|m','01-02|e']);X.R1467C.on=true;run('R1467.on=false');assert.equal(run("r1465Slot(KT('2027-01-02',14),'KBL','농구')"),'2027-01-02|e');run('R1467.on=true');
const gm=(h,d,x)=>({m:{home:h,away:'z'},t:T(d,x),sl:d+'|'+(x<6?'n':x<13?'m':'e'),F:{},p:.6});const e=(h,d,x,s,p)=>({k:d+h,sl:d+'|'+s,h,a:'z',t:T(d,x),p,st:'hit'});
X.set(()=>[gm('A','2027-01-06',9),gm('B','2027-01-06',19)]);st.r1465={L:[e('N','2027-01-06',2,'n',.7),e('Y','2027-01-05',22,'e',.6)],O:[]};
assert.deepEqual(X.r1463List(T('2027-01-06',7)).map(x=>x.id.slice(-1)),['m','e','n'],'다음 경기가 있는 칸이 위로');assert.deepEqual(X.r1463List(T('2027-01-06',5.5)).map(x=>x.id.slice(5)),['01-06|m','01-06|e','01-06|n','01-05|e']);
st.r1465={L:[1,2,3,4].map(i=>e('L'+i,'2027-01-06',6.5,'m',.5+i/100)),O:[{...e('P','2027-01-06',7,'m',.8),st:null}]};{const r=X.r1463List(T('2027-01-06',7.01)).find(x=>x.id.endsWith('m'));assert.equal(r.rows.length,5);assert.equal(r.rows[0].e.h,'P','막 시작한 픽도 바로 자리를 지킴');}
X.R1466C.on=false;assert.deepEqual(ids('2027-01-06',12),['01-06|d']);console.log('r1465 ok');
