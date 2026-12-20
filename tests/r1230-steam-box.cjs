// R1230 (형님 12/21 "배당급변이 쫌 이상한데?"): each 🔥 pick on its own line with its own odds, "움직였다" only when Pinnacle really moved, same/opposite side vs 👉 최종 픽
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(require('path').join(__dirname,'..','자동마킹.js'),'utf8');
function grab(n){const i=s.lastIndexOf('function '+n+'(');let d=0;for(let k=s.indexOf('{',i);k<s.length;k++){if(s[k]==='{')d++;else if(s[k]==='}'){d--;if(!d)return s.slice(i,k+1);}}}
const mk=fin=>new Function('r983Esc','r560N','r1228Final',grab('r1178Lab')+grab('r1230Badge')+';return r1230Badge;')(String,String,()=>fin);
const m={home:'PSV',away:'ZWO',date:'2026-12-21'};
const L=[{home:'PSV',away:'ZWO',fam:'HANDICAP',line:-2,label:'승',odds:1.77,pin:.59,p0:.55,imp:.52,edge:.07,move:.04},{home:'PSV',away:'ZWO',fam:'HANDICAP',line:-1,label:'승',odds:1.34,pin:.77,p0:.74,imp:.71,edge:.07,move:.03}];
let h=mk({f:'HANDICAP',l:'승',ln:-1,lab:'PSV -1 승'})(m,L);
assert((h.match(/🔥 배당급변/g)||[]).length===2,'one line per pick');
assert(h.includes('1.77배')&&h.includes('1.34배'),'each pick has its own odds');
assert(h.includes('피나클 55% → 59%로 이쪽으로 움직였는데'),'moved');
assert(h.includes('👉 최종 픽과 같은 쪽'),'same as final pick (-1)');
assert(!h.includes(' · PSV -1'),'not joined');
const G=[{home:'MIL',away:'GSW',fam:'TOTAL',line:230.5,label:'오버',odds:1.79,pin:.54,p0:null,imp:.49,edge:.05,move:null}];
h=mk({f:'TOTAL',l:'언더',ln:230.5,lab:'언더 230.5'})({home:'MIL',away:'GSW'},G);
assert(!h.includes('움직였는데'),'no move -> does not say Pinnacle moved');
assert(h.includes('피나클이 크게 움직인 건 아님'));
assert(h.includes('반대쪽'),'opposite side of the same bet');
h=mk({pass:1})({home:'MIL',away:'GSW'},G);assert(!h.includes('최종 픽'),'no final pick -> no side note');
h=mk({f:'MONEYLINE',l:'승',ln:null,lab:'MIL 승'})({home:'MIL',away:'GSW'},G);assert(!h.includes('같은 쪽')&&!h.includes('반대쪽'),'different bet -> no side note');
assert(s.includes("if(R1230.on)return r1230Badge(m,L);"));
console.log('r1230 ok');
// R1230c: 💡 경기 팁 — one 🔥 line per pick, no false "먼저 움직인 쪽"
assert(s.includes("if(R1230.on&&F.length)return F.slice(0,2).map(z=>"),'tip: one line per pick');
assert(s.includes("크게 움직이진 않음"),'tip: says when Pinnacle did not move');
assert(s.includes("피나클이 베트맨보다 더 높게 보는 픽"),'steam list header no longer claims every pick moved');
console.log('r1230c ok');
// R1230d: 없음 box names the closest side and the bar
{const F=new Function('r983Esc',grab('r1230Near')+';return r1230Near;')(String);
const R={M:[{ch:[{l:'승',lab:'아스널 -1 승',o:1.85,pp:.49,b:.48},{l:'패',lab:'맨유 +1 승',o:1.85,pp:.51,b:.52}]},{ch:[{l:'승',lab:'아스널 승',o:1.29,pp:.69,b:.70}]}]};
const h=F(R);assert(h.includes('가장 가까운 쪽: 아스널 -1 승')&&h.includes('피나클 49% vs 베트맨 48% (+1%p)')&&h.includes('+5%p'),h);
assert(F({M:[{ch:[{l:'승',lab:'x',o:1.2,pp:.8,b:.8}]}]}).includes('볼 픽이 없습니다'));console.log('r1230d ok');}
