// R1332: a game past its time that has not begun keeps its card as 곧 시작, and a game without a live source still goes away (R820)
const fs=require('fs'),path=require('path'),assert=require('assert');const s=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
const i=s.indexOf('const R1332={'),j=s.indexOf('return {at:j.at||null,now:',i),k=s.indexOf('\n',j);assert(i>0&&k>j);
const now=Date.now(),m=60e3;let feed=[];const mk=(no,sport,league,dt,home='홈'+no,away='원정'+no)=>({no,sport,league,home,away,gmTs:1,date:'',time:'',ts:now+dt*m});
const run=(ms,games)=>new Function('r804Feed','groupMarkets','gameTimeMs','gameSeed','r507NameSim','r768Find','r804Pick','r804Status','MEM',s.slice(i,k)+';return {r804Live,r1332Pre};')(async()=>({at:'x',games}),L=>new Map(L.map(x=>[x.no,[x]])),x=>x.ts,x=>'s'+x.no,(a,b,x,y)=>x===y?1:0,()=>null,()=>null,()=>null,{}).r804Live({markets:ms});
(async()=>{const g=(id,sp,lg,dt,o)=>({id,sp,src:'espn',lg,t:now+dt*m,h:'홈1',a:'원정1',live:false,fin:false,hs:null,as:null,feed:[],...o});const ids=async(ms,gs)=>(await run(ms,gs)).games.map(x=>x.id);
for(const [sp,lg] of [['농구','NBA'],['농구','KBL'],['배구','V리그'],['축구','EPL'],['야구','KBO']]){
assert.deepEqual(await ids([mk(1,sp,lg,30)],[]),['bm1'],'an hour before');assert.deepEqual(await ids([mk(1,sp,lg,90)],[]),[]);
const r=await run([mk(1,sp,lg,-5)],[]);assert.equal(r.games.length,1,'5 minutes late: still there');assert(!r.games[0].nodata&&!r.games[0].live);
assert.deepEqual(await ids([mk(1,sp,lg,-11)],[]),[],'no source after 10 minutes: gone (R820)');
assert.deepEqual(await ids([mk(1,sp,lg,-40)],[g('x1',sp,lg,-40,{preAt:now-3*m})]),['x1'],'the source says not started: one card');
assert.deepEqual(await ids([mk(1,sp,lg,-40)],[g('x1',sp,lg,-40,{preAt:now-31*m})]),[],'the source went quiet');
assert.deepEqual(await ids([mk(1,sp,lg,-200)],[g('x1',sp,lg,-200,{preAt:now})]),[],'three hours is the end');
assert.deepEqual(await ids([mk(1,sp,lg,-40)],[g('x1',sp,lg,-40,{live:true,hs:0,as:0})]),['x1'],'then it is the live card');}
assert(s.includes("'곧 시작 · 예정 '"));const py=fs.readFileSync(path.join(__dirname,'..','tools/live/live.py'),'utf8');assert(py.includes("pre_espn(ev, 'nba'")&&py.includes("pre_espn(ev, 'nhl'")&&py.includes("last['fbpre']"));console.log('r1332 ok');})().catch(e=>{console.error(e);process.exit(1)});
