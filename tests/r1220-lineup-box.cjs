// R1220b (형님 "전에 있었던 선발명단 후 변경은 어디갔지?"): 🔄 칸 sits under 🔥 on every card, for every game not started
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(require('path').join(__dirname,'..','자동마킹.js'),'utf8');
function grab(n){const i=s.lastIndexOf('function '+n+'(');let d=0;for(let k=s.indexOf('{',i);k<s.length;k++){if(s[k]==='{')d++;else if(s[k]==='}'){d--;if(!d)return s.slice(i,k+1);}}}
const t=Date.now()+10*3600e3,d=new Date(t+9*3600e3).toISOString();
const F=new Function('state','r983Esc','liveGameStartMs','r560N',grab('r1187Perf')+grab('r1187Box')+grab('r1224Box')+grab('r1220Lu')+';return r1220Lu;')({r1049:{}},String,()=>t,String);
const m={gmTs:'1',home:'A',away:'B',date:d.slice(0,10),time:d.slice(11,16)};
assert(F(m).includes('선발 확인 후 변경'),'shows 10h before');
assert(F(Object.assign({_nhl:{}},m)).includes('선발 골리'),'hockey says 골리 (R1224 automatic goalie box)');
assert(s.includes("+(r1178Badge(m)||r1219Bet(m)||r1219Calm(m))+r1220Lu(m)+r1097Tip(m);"),'under the 🔥 box');
assert(!s.includes("+'</div>'+(typeof r1187Box==='function'?r1187Box(m):'')"),'not twice');
console.log('r1220 ok');
