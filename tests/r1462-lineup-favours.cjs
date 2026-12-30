// R1462 (형님 12/31 06:00 "경기 선발명단 나오면 시험중성적 팝업처럼 어떤팀이 유리하다 하고 팝업창 만들어줘")
const fs=require('fs'),cp=require('child_process'),os=require('os'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
/* perf.sh: a new line-up check needs adv; an unchanged one and older games do not */
const sh=fs.readFileSync(__dirname+'/../tools/claude-picks/perf.sh','utf8'),i=sh.indexOf('const av=[];if(process.env.R1462_OFF'),j=sh.indexOf('/* R1345 (형님');assert.ok(i>0&&j>i&&!sh.slice(i,j).includes("'"));
const run=(a,old,off)=>{const f=os.tmpdir()+'/r1462-'+process.pid+'.js';fs.writeFileSync(f,'const a='+JSON.stringify(a)+',c={perf:'+JSON.stringify(old||{})+'};'+sh.slice(i,j)+';console.log("OK")');const r=cp.spawnSync('node',[f],{env:{...process.env,R1462_OFF:off?'1':''},encoding:'utf8'});return r.status===0?'OK':r.stderr;};
const K='260155|입스위치 타운|첼시',V=(adv,d='2026-12-31')=>({[K]:{d,lu:{at:'04:31',ch:false,txt:'선발 확인',...(adv?{adv}:{})}}}),W='첼시 주포 주앙 페드루가 벤치에서 시작합니다';
assert.match(run(V()),/R1462/);assert.equal(run(V(),V()),'OK','같은 확인은 그대로');assert.equal(run(V(null,'2026-12-30')),'OK');assert.equal(run(V(),null,true),'OK','끄면 예전대로');
assert.equal(run(V({s:'h',why:W})),'OK');assert.equal(run(V({s:'n',why:'두 팀 모두 예상한 선발이 그대로 나왔습니다'})),'OK');assert.match(run(V({s:'홈',why:W})),/adv\.s/);assert.match(run(V({s:'h',why:'짧다'})),/10~90자/);assert.match(run(V({s:'h',why:'첼시 배당이 올라 입스위치 쪽이 좋아졌습니다'})),/뺄 말: 배당/);
/* server keeps the field, junk is dropped */
const cl=new Function(s.slice(s.indexOf('function r1049Clean('),s.indexOf('function r898Clean('))+';return r1049Clean;')();
const C=adv=>cl({[K]:{d:'2026-12-31',rows:[['a','b']],lu:{at:'04:31',txt:'x',adv}}})[K].lu.adv;assert.deepEqual(C({s:'h',why:W,x:1}),{s:'h',why:W});assert.equal(C({s:'z',why:W}),undefined);assert.equal(C(undefined),undefined);
/* page */
const a=s.indexOf('const R1462={on:true'),b=s.indexOf('function r1370Top(){'),src=s.slice(a,b);assert.ok(!src.includes('`')&&!src.includes('\\')&&!src.includes('${'),'inside the page template');
let now=Date.parse('2026-12-31T04:40:00+09:00');class D extends Date{constructor(...x){x.length?super(...x):super(now);}static now(){return now;}}
const mem={},state={markingGames:[],r1224:{at:now,games:{}}},perf={};let F={f:'HANDICAP',l:'승',ln:2,lab:'x',o:1.43};
const T=(m,F)=>F.f==='TOTAL'?{k:'T'}:F.f==='HANDICAP'?{k:'H',s:F.l==='승'?'h':'a',own:F.l==='승'?F.ln:-F.ln}:{k:'M',s:F.l==='승'?'h':'a'};
const g=(h,a,time,sport='축구',x={})=>({home:h,away:a,date:'2026-12-31',time,sport,league:sport==='농구'?'NBA':'EPL',...x}),ms=m=>Date.parse(m.date+'T'+m.time+':00+09:00');let L=[];
const lu=v=>v&&v.lu?{t:Date.parse('2026-12-31T'+v.lu.at+':00+09:00'),at:v.lu.at}:null;
const P=new Function('Date','state','window','localStorage','r560N','r983Esc','r1251Hm','r1387Games','r1181Ok','r1187Perf','r1460Lu','r1278Fill','r1228Final','r1420Tgt','r1420U','r1400W','document',src+';return {R1462,r1462List,r1462Row,r1462Close,r1462Seen,r1462Key,r1462Pick};')(D,state,{},{getItem:k=>mem[k]||null,setItem:(k,v)=>{mem[k]=v;}},x=>x,String,t=>new Date(t+9*3600e3).toISOString().slice(11,16),()=>L.map(m=>({m,t:ms(m),live:ms(m)<=now})),()=>true,m=>perf[m.home]||null,lu,(m,f)=>f,()=>F,T,m=>m.sport==='농구'?'점':'골',n=>n>0?'+'+n+' 플핸':n+' 마핸',{getElementById:()=>null,head:{appendChild(){}},body:{appendChild(){}},createElement:()=>({setAttribute(){},style:{},remove(){}})});
const ip=g('입스위치','첼시','05:15');L=[ip];perf['입스위치']={lu:{at:'04:31',txt:'선발',adv:{s:'h',why:W}}};
let R=P.r1462List();assert.equal(R.length,1);assert.equal(R[0].k,'선발 명단');let h=P.r1462Row(R[0]);assert.ok(h.includes('입스위치 <span>유리</span>')&&h.includes(W)&&h.includes('입스위치 +2 플핸')&&!h.includes('<i>'),h);
/* the favoured team is not the picked team: one line says how both can be true */
perf['입스위치'].lu.adv.s='a';const say=()=>(P.r1462Pick(P.r1462List()[0]).match(/<i>(.*?)<\/i>/)||[])[1]||'';
assert.equal(say(),'첼시 승리로 끝나도 1골 차면 맞는 픽입니다');F={...F,ln:1};assert.equal(say(),'비기기만 해도 맞는 픽입니다');F={...F,ln:8.5};assert.equal(say(),'첼시 승리로 끝나도 8골 차 안이면 맞는 픽입니다');F={f:'MONEYLINE',l:'승',lab:'입스위치 승',o:2};assert.match(say(),/기록과 배당까지/);F={f:'TOTAL',l:'언더',ln:2.5,lab:'언더 2.5',o:1.7};assert.equal(say(),'');F={pass:1};assert.match(P.r1462Pick(P.r1462List()[0]),/아직 안 나왔습니다/);
/* closed once → stays closed until the favoured side changes; gone at the start */
P.r1462Close();const nw=()=>P.r1462List().filter(r=>!P.r1462Seen().includes(P.r1462Key(r))).length;assert.equal(nw(),0);perf['입스위치'].lu.at='04:38';assert.equal(nw(),0);perf['입스위치'].lu.adv={s:'n',why:'두 팀 모두 그대로'};assert.equal(nw(),1);assert.ok(P.r1462Row(P.r1462List()[0]).includes('어느 쪽도 유리하지 않습니다'));
now=ms(ip);assert.equal(P.r1462List().length,0,'started');now=Date.parse('2026-12-31T04:40:00+09:00');
/* a check from the evening before is not a line-up; an entry without adv stays quiet */
perf['유타']={lu:{at:'04:00',adv:{s:'h',why:W}}};L=[g('유타','뉴욕','11:00','농구')];assert.equal(P.r1462List().length,0);perf['유타'].lu.at='06:00';now=Date.parse('2026-12-31T08:00:00+09:00');assert.equal(P.r1462List()[0].k,'결장 확인');delete perf['유타'].lu.adv;assert.equal(P.r1462List().length,0);
/* own count: soccer only without a written check, 35 minutes before, 2+ regulars apart; hockey goalies */
now=Date.parse('2026-12-31T04:40:00+09:00');const x={done:1,at:new Date(now).toISOString(),home:{miss:4,names:['A','B','C']},away:{miss:0,names:[]}},fu=g('풀럼','아스널','05:10','축구',{r643:x});L=[fu];state.markingGames=[fu];R=P.r1462List();assert.equal(R[0].s,'a');assert.equal(R[0].why,'풀럼 주전 4명 빠짐 (A, B 외) · 아스널 주전 그대로');x.away.miss=3;assert.equal(P.r1462List().length,0);x.away.miss=0;fu.time='05:30';assert.equal(P.r1462List().length,0);fu.time='05:10';perf['풀럼']={lu:{at:'04:33',txt:'선발'}};assert.equal(P.r1462List().length,0,'a written check without adv is not overruled');
const nh={...g('보스턴','에드먼턴','09:30','하키'),_nhl:{}};L=[nh];const G=state.r1224.games['보스턴|에드먼턴']={ok:now,h:{n:'K',c:1},a:{n:'J',c:1},hu:'S',au:'J'};assert.equal(P.r1462List()[0].s,'a');G.h.c=0;assert.equal(P.r1462List().length,0,'not confirmed');G.h={n:'S',c:1};assert.equal(P.r1462List().length,0,'both usual');
P.R1462.on=false;L=[ip];assert.equal(P.r1462List().length,0);
console.log('r1462 ok');
