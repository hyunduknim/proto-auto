// R1225 (형님 "모든 종목에 한시간전 선발명단 다 나오게 만들어줘 더 이상 안물어보게 해줘"): 🔄 칸 shows the site's own line-up / absence news for every sport
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(require('path').join(__dirname,'..','자동마킹.js'),'utf8');
function grab(n){const i=s.lastIndexOf('function '+n+'(');let d=0;for(let k=s.indexOf('{',i);k<s.length;k++){if(s[k]==='{')d++;else if(s[k]==='}'){d--;if(!d)return s.slice(i,k+1);}}}
const esc=v=>String(v==null?'':v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let T=Date.now()+30*60000;const st={r1049:{}};
const F=new Function('state','r983Esc','liveGameStartMs','r560N',grab('r1187Perf')+grab('r1187Box')+grab('r1224Box')+grab('r1173Team')+grab('r1225Hm')+grab('r1225Sig')+grab('r1225Lu')+grab('r1220Lu')+';return {lu:r1220Lu,sig:r1225Sig};')(st,esc,()=>T,String);
const d=new Date(T+9*3600e3).toISOString(),base={gmTs:'1',home:'홈',away:'원정',date:d.slice(0,10),time:d.slice(11,16)};
// soccer, ESPN XI out
let x=F.lu(Object.assign({sport:'축구',league:'EPL',r1225e:true,r643:{at:new Date().toISOString(),done:true,home:{miss:3,names:['Kim','Lee','Park'],xi:['A1','A2']},away:{miss:0,names:[],xi:['B1']}},r768:{lu:{h:{f:'4-3-3',xi:['A1','A2'],miss:['Kim']},a:{f:'4-4-2',xi:['B1'],miss:[]}}}},base));
assert(x.includes('선발 명단 발표됨')&&x.includes('4-3-3')&&x.includes('주전 3명 빠짐')&&x.includes('주전 그대로')&&x.includes('선발 11명 보기')&&x.includes('ESPN·API-Football'),'soccer lineup shown: '+x);
assert(x.includes('r1187 c')&&x.includes('참고만'),'3+ regulars missing is flagged');
// soccer, API-Football only
x=F.lu(Object.assign({sport:'축구',league:'K',r768:{lu:{h:{f:'3-5-2',xi:['Z'],miss:['Q','W']},a:{f:'4-4-2',xi:['Y'],miss:null}}}},base));
assert(x.includes('3-5-2')&&x.includes('주전 2명 빠짐')&&x.includes('선발 나옴')&&x.includes('r1187 s'),'API-Football lineup: '+x);
// soccer waiting
x=F.lu(Object.assign({sport:'축구',league:'EPL',r1225e:true},base));assert(x.includes('발표 기다리는 중'),'waiting within 1h');
T=Date.now()+5*3600e3;x=F.lu(Object.assign({sport:'축구',league:'EPL',r1225e:true},base));assert(x.includes('쯤 발표')&&x.includes('자동으로'),'before 1h: time shown');
x=F.lu(Object.assign({sport:'축구',league:'??'},base));assert(x.includes('기사로 확인'),'no source said plainly');
T=Date.now()+30*60000;
// NBA official report
x=F.lu(Object.assign({sport:'농구',league:'NBA',r1173:{rep:'12:30',hin:true,ain:true,h:{o:['Star'],d:[],q:['Q1'],ns:false},a:{o:[],d:[],q:[],ns:false}}},base));
assert(x.includes('결장 확인')&&x.includes('NBA 공식 부상 리포트')&&x.includes('결장 Star')&&x.includes('결장 없음')&&x.includes('r1187 c'),'NBA official: '+x);
x=F.lu(Object.assign({sport:'농구',league:'NBA',r644:{home:{keyOut:['K'],out:['K','O'],keyQ:[]},away:{keyOut:[],out:[],keyQ:['P']}}},base));
assert(x.includes('ESPN 부상 명단')&&x.includes('⭐K')&&x.includes('불투명 P'),'NBA ESPN fallback: '+x);
x=F.lu(Object.assign({sport:'농구',league:'NBA'},base));assert(x.includes('부상 리포트 기다리는 중'),'NBA waiting');
// domestic
for(const [sp,lg] of [['농구','KBL'],['농구','WKBL'],['배구','KOVO남'],['배구','V리그여']]){x=F.lu(Object.assign({sport:sp,league:lg},base));assert(x.includes('기사로 확인')&&x.includes('국내 농구·배구는 공식 선발 자료가 없어')&&x.includes('확인 중'),lg+': '+x);}
// R1226: once Claude's news check (perf lu) is in, the domestic card shows it instead of the no-data box
st.r1049['1|국내홈|국내원정']={lu:{at:'13:13',ch:false,txt:'결장 소식 없음'}};
{const g=Object.assign({},base,{sport:'농구',league:'KBL',home:'국내홈',away:'국내원정'});const p=F.lu(g);assert(p.includes('13:13')&&p.includes('결장 소식 없음')&&!p.includes('기사로 확인'),'domestic lu shown: '+p);}
// Claude's own lineup check still shows under it
st.r1049['1|홈|원정']={lu:{at:'21:00',ch:false,txt:'ok'}};
// hockey untouched
assert(F.lu(Object.assign({_nhl:{}},base)).includes('선발 골리'),'hockey goalie box');
assert(F.sig(Object.assign({r643:{at:'x',done:true}},base))!==F.sig(base),'lineup data changes the card signature');
// server
assert(s.includes("r643:(rep||first)?.r643??null,r644:(rep||first)?.r644??null")&&s.includes('r1225e:'),'every game carries line-up data');
assert(s.includes("miss:Array.isArray(f.lu.h.miss)"),'API-Football XI and missing regulars published');
assert(s.includes("xi:xn};}"),'ESPN XI names kept');
assert(s.includes("typeof r1225Sig==='function'?r1225Sig(m):''"),'render signature includes line-ups');
console.log('r1225 ok');
