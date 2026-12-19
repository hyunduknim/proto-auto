// R1224 (owner 12/20 02:57 "2시 넘었는데도 선발이 안나오는경우도 있네 이런일 없게"): the Worker reads ESPN's NHL starting goalies by itself and the hockey 🔄 칸 shows them
const fs=require('fs'),path=require('path'),assert=require('assert');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
function grab(name){const i=src.indexOf('function '+name+'(');assert(i>=0,name);let d=0,j=src.indexOf('{',i);for(let k=j;k<src.length;k++){if(src[k]==='{')d++;else if(src[k]==='}'){d--;if(!d)return src.slice(i,k+1);}}}
const page=src.indexOf('const INDEX=`');assert(src.indexOf('const R1224=')<page&&src.indexOf('function r1224Box(')>page);
assert(src.includes("await settlementCheck('NHL_GOALIE',()=>r1224Refresh(cur));")&&src.includes('r1224:(()=>{try{return r1224Pub(state);}'));
const box=grab('r1224Box'),lu=grab('r1220Lu');assert(!/`|\$\{|\\/.test(box+lu),'page-safe');
const R1224=src.match(/const R1224=\{[^;]*\};/)[0];
(async()=>{
const now=Date.now(),T=now+40*60000;let calls=[];
const ev=(hc,ac)=>({date:new Date(T).toISOString(),competitions:[{competitors:[{homeAway:'home',team:{displayName:'Florida Panthers'},probables:hc?[{name:'probableStartingGoalie',athlete:{displayName:hc[0]},status:{type:hc[1]}}]:[]},{homeAway:'away',team:{displayName:'Calgary Flames'},probables:ac?[{name:'probableStartingGoalie',athlete:{displayName:ac[0]},status:{type:ac[1]}}]:[]}]}]});
let J={events:[ev(['Sergei Bobrovsky','probable'],null)]};
const f=new Function('get',R1224+"const R841KR={'Florida Panthers':'플로리다','Calgary Flames':'캘거리'};async function r633Json(u){return get(u);}"+['r1224Kr','r1224G','r1224Refresh','r1224Usual','r1224Pub'].map(n=>(n==='r1224Refresh'?'async ':'')+grab(n)).join('\n')+';return {r1224Refresh,r1224Pub};')(async u=>{calls.push(u);return J;});
const st={r1049Perf:{'000000|플로리다|캘거리':{t:new Date(T).toISOString()}}};
let r=await f.r1224Refresh(st);assert.strictEqual(r.n,1);assert(calls[0].includes('hockey/nhl/scoreboard?dates='));
let g=st.r1224.games['플로리다|캘거리'];assert(g.h.n==='Sergei Bobrovsky'&&g.h.c===0&&!g.a);
r=await f.r1224Refresh(st);assert.strictEqual(r.skip,'wait','5 min gap near the game');
st.r1224.at=0;J={events:[ev(['Jacob Markstrom','confirmed'],['Devin Cooley','confirmed'])]};await f.r1224Refresh(st);
g=st.r1224.games['플로리다|캘거리'];assert(g.h.n==='Jacob Markstrom'&&g.h.c===1&&g.h0==='Sergei Bobrovsky'&&g.a.c===1);
st.r1224.hist={'플로리다':['Sergei Bobrovsky','Sergei Bobrovsky','Spencer Knight']};const P=f.r1224Pub(st);assert.strictEqual(P.games['플로리다|캘거리'].hu,'Sergei Bobrovsky');
// card
const Box=new Function('state','Date0',"const r983Esc=v=>String(v==null?'':v),r560N=x=>x;function liveGameStartMs(m){return m.t;}function r1187Perf(){return state.PF||null;}function r1187Box(){return 'LU';}"+box+lu+';return {r1224Box,r1220Lu};');
const m={_nhl:{},home:'플로리다',away:'캘거리',t:T};
let h=Box({r1224:P}).r1220Lu(m);assert(h.includes('선발 골리')&&h.includes('Jacob Markstrom')&&h.includes('✅ 확정')&&h.includes('처음 예상(Sergei Bobrovsky)에서 바뀜')&&h.includes('평소 골리(Sergei Bobrovsky) 대신')&&h.includes('r1187 c'));
h=Box({r1224:{at:now,games:{}}}).r1220Lu(m);assert(h.includes('⏳ 확인 중')&&!h.includes('02:00쯤'),'no bare time when not found yet');
h=Box({r1224:{at:now-3*3600e3,games:{}}}).r1220Lu(m);assert(h.includes('확인 못 함'));
h=Box({r1224:{at:now,games:{}}}).r1220Lu({...m,t:now+5*3600e3});assert(h.includes('3시간 전부터'));
h=Box({r1224:{at:now,games:{'콜럼버스|킹스':{t:T,h:{n:'Jet Greaves',c:1},a:{n:'Anton Forsberg',c:1}}}},PF:{rows:[['🥅 골리','ESPN 예상 콜럼버스 Cam Talbot · LA 킹스 Anton Forsberg']]}}).r1220Lu({_nhl:{},home:'콜럼버스',away:'킹스',t:T});assert(h.includes('아래 분석은 Cam Talbot 기준')&&h.split('아래 분석은').length===2&&h.includes('r1187 c'),'analysis assumed another goalie');
assert.strictEqual(Box({}).r1220Lu({home:'a',away:'b',t:T}),'LU','other sports unchanged');
console.log('r1224 ok');})().catch(e=>{console.error(e);process.exit(1);});
