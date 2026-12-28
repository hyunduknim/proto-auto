/* R1395: the Worker reads the free-source af_soccer.json (ESPN + EPL list) with the same rules, never uses an old feed, and says 정보 없음 where no 결장 list exists */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
const cut=(a,b)=>{const i=s.indexOf(a);assert.ok(i>=0,a);return s.slice(i,s.indexOf(b,i));};
const src=[cut('const R1395={','const R768={url'),cut('function r768Find(state,m)','function r768Why'),cut('function r768Why','const R755='),cut('const R778={','/* R792 ①②')].join('\n');
const C={Date,Math,Number,String,Array,Object,isFinite,clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),gameTimeMs:m=>m.t,gameSeed:m=>m.home,R768:{tolMs:25*60000},r507NameSim:(_,__,a,b)=>a===b?1:0,r768Sim:(a,b)=>a===b?1:0};vm.createContext(C);vm.runInContext(src,C);
const T=Date.now()+3600e3,fx=(o)=>({id:401,t:T,lg:'Championship',lgid:40,h:'A',a:'B',src:'espn',inj:{h:[],a:[]},injNA:true,lu:null,ts:{h:{form:'WWDLL',gf:[2,1],ga:[1,1],pl:[8,8]},a:{form:'DDDDD',gf:[1,1],ga:[1,2],pl:[8,8]}},...o});
const st=(at,f)=>({r768:{at:new Date(at).toISOString(),fx:[f]}}),m={sport:'축구',home:'A',away:'B',t:T};
let i=C.r768Info(st(Date.now(),fx()),m);assert.equal(i.injNA,true);assert.equal(i.src,'espn');
assert.equal(C.r768Info(st(Date.now()-7*3600e3,fx()),m),null,'a feed older than 6 hours is not shown');assert.ok(C.r768Info(st(Date.now()-5*3600e3,fx()),m));
let q=C.r778Info(st(Date.now(),fx()),m);assert.equal(q.pred,null);assert.deepEqual({...q.xg},{h:2,a:1},'goals from home/away averages as before');
let z=C.r778Adj(q,'MONEYLINE','승',null,.6);assert.equal(z.p,.6,'no API-Football prediction → 일반승 keeps its chance');z=C.r778Adj(q,'TOTAL','오버',2.5,.5);assert.ok(Math.abs(z.p-(.5*.8+.2*C.r778Over(3,2.5)))<1e-9,'언오버 part unchanged');
q=C.r778Info(st(Date.now(),fx({lu:{h:{f:'4-3-3',xi:Array(11).fill('x'),miss:['가','나']},a:{f:'4-4-2',xi:Array(11).fill('y'),miss:[]}}})),m);assert.deepEqual([...q.out.h],['가','나']);assert.equal(C.r778Adj(q,'MONEYLINE','승',null,.6).p,.57,'missing regulars count as before');
q=C.r768Info(st(Date.now(),fx({injNA:false,injSrc:'EPL 공식',inj:{h:[['Coyle','Questionable','Injury','fpl1',{key:1}],['Norton','Missing Fixture','Suspended','fpl2']],a:[]}})),m);assert.equal(q.injSrc,'EPL 공식');assert.deepEqual(q.inj.h.map(x=>[x.q,x.w]).flat(),[true,'부상',false,'징계']);
/* the page: labels follow the source, unknown is never 없음 */
const L=new Function(cut('function r1395S(f)','\nfunction r1108Inj')+';return r1395S')();assert.deepEqual([L({injSrc:'EPL 공식',src:'espn'}),L({src:'espn'}),L({}),L(null)],['EPL 공식','ESPN','API-Football','API-Football']);
assert.ok(s.includes("na95?'명단 정보 없음':'없음'"));assert.ok(s.includes('이 리그는 결장 명단이 나오지 않아 배당만 봅니다'));assert.ok(s.includes('...(x.injNA?{na:true}:{})'));
console.log('r1395-free-feeds ok');
