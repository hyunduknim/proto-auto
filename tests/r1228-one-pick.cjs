// R1228 (형님 "유력한쪽 클로드결론 배당전문가판단 서로 전부 다 달라서 너무 헷깔린다" → "1,2번 합쳐줘 대신 픽은 하나로통일"): one 👉 최종 픽 per card, the rest folded as 참고
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(require('path').join(__dirname,'..','자동마킹.js'),'utf8');
function grab(n){const i=s.lastIndexOf('function '+n+'(');let d=0;for(let k=s.indexOf('{',i);k<s.length;k++){if(s[k]==='{')d++;else if(s[k]==='}'){d--;if(!d)return s.slice(i,k+1);}}}
const esc=v=>String(v==null?'':v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const S={};const names=['r1216Lab','r1228Lab','r1228Star','r1228Auto','r1228Ex','r1228HkEx','r1228Same','r1381W','r1228Final','r1278Fill','r1228Say','r1228Fold','r1228Box','r1228Box0','r1228Nhl'];
const F=new Function('R1278','R1228','R1229','r983Esc','r560N','r1174Pick','r1184Wait','r1207Pick','r1219Pk','r1219Mk','r1219G','r1049Html',names.map(grab).join('')+';return {'+names.join(',')+'};')(
 {get on(){return !!S.fill}},{on:true},{on:true},esc,String,m=>S.star||null,m=>S.wait||0,m=>S.ex||{P:{none:'cut'},M:[]},m=>S.hk===null?null:S.hk||{},()=>S.X||[],()=>null,m=>S.nhlHtml||'');
const base={home:'홈팀',away:'원정팀',gmTs:'1',no:'1'};
const star=(f,l,ln,lab,o)=>({x:{f,ln},c:{l,lab,o}});
// soccer: auto pick wins, ⭐ different, 배당전문가 same as auto
S.star=star('MONEYLINE','승',null,'',1.9);S.ex={P:{xi:0,l:'언더'},M:[{f:'TOTAL',ln:2.5}],c:{lab:'언더 2.5',o:1.6}};
let m=Object.assign({sport:'축구',league:'EPL',market:'언오버',marketFamily:'TOTAL',pick:'언더',line:2.5,odds:1.6},base);
let b=F.r1228Box(m);assert(b.includes('👉 최종 픽')&&b.includes('🎯 자동마킹')&&b.includes('언더 2.5')&&b.includes('1.60배')&&b.includes('⭐ 경기력 분석 다름')&&b.includes('🧠 배당전문가 같음')&&!b.includes('🎯 자동마킹 같음'),'soccer final = auto: '+b);
assert(F.r1228Say(m,F.r1228Star(m)).includes('다름 (홈팀 승)'),'⭐ fold says 다름');
assert(F.r1228Say(m,F.r1228Ex(m)).includes('같음'),'expert fold says 같음');
// soccer, auto did not pick: ⭐ with low confidence
m=Object.assign({sport:'축구',league:'EPL',market:'미선정'},base);b=F.r1228Box(m);assert(b.includes('⭐ 경기력 분석')&&b.includes('홈팀 승')&&b.includes('합쳐 고른 픽')&&b.includes('🎯 자동마킹 고른 쪽 없음'),'soccer no auto: '+b);
// soccer before 1h, nothing yet
S.star=null;S.wait=1;b=F.r1228Box(m);assert(b.includes('픽 대기 중')&&b.includes('1시간 전'),'soccer waiting: '+b);S.wait=0;
// NBA: ⭐ wins over auto
S.star=star('HANDICAP','승',3.5,'홈팀 +3.5 승',1.81);S.ex={P:{xi:0,l:'패'},M:[{f:'MONEYLINE',ln:null}],c:{o:1.43}};
m=Object.assign({sport:'농구',league:'NBA',market:'일반',marketFamily:'MONEYLINE',pick:'패',line:null,odds:1.43},base);b=F.r1228Box(m);
assert(b.includes('⭐ 경기력 분석')&&b.includes('홈팀 +3.5 승')&&b.includes('🎯 자동마킹 다름')&&b.includes('🧠 배당전문가 다름'),'NBA final = ⭐: '+b);
// domestic / volleyball: 쉬어 가기
for(const [sp,lg] of [['배구','KOVO'],['농구','KBL'],['농구','WKBL']]){b=F.r1228Box(Object.assign({sport:sp,league:lg},base));assert(b.includes('쉬어 가기')&&b.includes('40%'),lg+': '+b);}
b=F.r1228Box(Object.assign({sport:'배구',league:'KOVO여',market:'핸디',marketFamily:'HANDICAP',pick:'패',line:1.5,odds:1.49},base));assert(b.includes('원정팀 -1.5 승'),'핸디 패 named by team: '+b);
// R1229: domestic game that 🎯 자동마킹 picked shows that pick
b=F.r1228Box(Object.assign({sport:'배구',league:'KOVO남',market:'핸디',marketFamily:'HANDICAP',pick:'승',line:-1.5,odds:1.7},base));assert(b.includes('🎯 자동마킹')&&b.includes('홈팀 -1.5 승')&&b.includes('1.70배')&&!b.includes('쉬어 가기'),'domestic auto: '+b);
b=F.r1228Box(Object.assign({sport:'농구',league:'KBL',market:'미선정'},base));assert(b.includes('쉬어 가기')&&b.includes('고르지 않은'),'domestic no auto: '+b);
// hockey: 하키 추천픽, expert compared by label
S.hk={lab:'오버 5'};S.X=[{f:'HANDICAP',ln:1.5,ch:[{lab:'홈팀 +1.5',o:1.47,p:.66,s:'h'},{lab:'원정팀 -1.5',o:2.6,p:.34,s:'a'}]}];
m=Object.assign({_nhl:{},sport:'하키'},base);b=F.r1228Box(m);assert(b.includes('⭐ 하키 추천픽')&&b.includes('오버 5')&&b.includes('🧠 배당전문가 다름'),'hockey: '+b);
S.hk={wait:1};b=F.r1228Box(m);assert(b.includes('픽 대기 중')&&b.includes('1시간쯤 전'),'hockey wait: '+b);
// hockey Claude conclusion folded
S.nhlHtml='<div class="r953 r1049"><div class="r953H">x</div><div class="r953R">row</div><div class="r1049C"><div class="r1049T">✅ 클로드 결론</div><p>탬파베이 승</p></div></div>';
b=F.r1228Nhl(m);assert(b.includes('<details')&&b.includes('픽은 위 👉 최종 픽')&&b.includes('row')&&b.indexOf('row')<b.indexOf('<details')&&b.endsWith('</div>'),'hockey 결론 folded: '+b);
// wiring
assert(s.includes("(R1228.on?r1228Box(m)+(typeof r1303Html==='function'?r1303Html(m,1):'')+(typeof r1311Html==='function'?r1311Html(m):''):'')+r1089Fav(m)")&&s.includes("return h+(R1228.on?r1228Box(m)+(typeof r1303Html==='function'?r1303Html(m,1):''):'')+r1219Top(m)"),'final box on both card types');
assert(s.includes("r1089R'+(r===ok&&!R1228.on?' top':'')")&&s.includes("(R1228.on?'':r1216Note(m,K74))")&&s.includes("(R1228.on?'':nt)"),'% 표 ⭐ marks and notes off');
assert(s.includes("r1228Fold('⭐ 경기력 분석 픽'")&&s.includes("r1228Fold('🧠 배당전문가 판단',r1228Say(m,r1228Ex(m))")&&s.includes("r1228Fold('✅ 클로드 결론'")&&s.includes("r1228Fold('🧠 배당전문가 판단',r1228Say(m,r1228HkEx(X))"),'other opinions folded');
// R1278: every card gets a pick, weak ones marked; waiting stays
S.fill=1;S.hk=null;S.X=[{f:'MONEYLINE',ln:null,ch:[{lab:'홈팀 승',o:1.9,p:.51,s:'h'},{lab:'원정팀 승',o:1.95,p:.49,s:'a'}]},{f:'TOTAL',ln:6.5,ch:[{lab:'오버 6.5',o:1.8,p:.54},{lab:'언더 6.5',o:2.1,p:.46}]}];
const nh=fit=>F.r1228Box(Object.assign({_nhl:{fit},sport:'하키'},base));
b=nh('원정팀 일반승 — 확신 낮음');assert(!b.includes('약한 픽')&&b.includes('원정팀 승')&&b.includes('1.95배'),b);b=nh('오버 5.5 — 확신 낮음');assert(b.includes('오버 6.5')&&b.includes('1.80배'),b);b=nh('패스 — 반반');assert(!b.includes('약한 픽')&&b.includes('🧠 배당전문가'),b);
S.star=star('HANDICAP','승',3.5,'홈팀 +3.5 승',1.81);b=F.r1228Box(Object.assign({sport:'농구',league:'KBL',market:'미선정'},base));assert(!b.includes('약한 픽')&&b.includes('홈팀 +3.5 승'),b);S.star=null;S.wait=1;b=F.r1228Box(Object.assign({sport:'축구',league:'EPL',market:'미선정'},base));assert(b.includes('픽 대기 중'),b);
console.log('r1228 ok');
