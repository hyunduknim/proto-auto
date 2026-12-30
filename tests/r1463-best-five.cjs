// R1463 (형님 12/31 07:32 "그렇게 바꾸기"): 🏆 오늘의 BEST = the five final picks of the day with the highest chance · R1464: 💡 경기 팁 off the menu
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const a=s.indexOf('const R1463={on:true'),b=s.indexOf('function r1108Render(){',a),src=s.slice(a,b);assert.ok(a>0&&b>a&&!src.includes('`')&&!src.includes('\\')&&!src.includes('${'),'inside the page template');
const now=Date.parse('2026-12-31T07:40:00+09:00');class D extends Date{constructor(...x){x.length?super(...x):super(now);}static now(){return now;}}
const g=(home,time,p,o,x={})=>({m:{home,away:home+'2',time,date:'2026-12-31',league:'NBA',sport:'농구',...x.m},F:x.F===undefined?{lab:home+' 승',f:'MONEYLINE',l:'승',o}:x.F,p,live:x.live});
let G=[];const put=()=>{state.markingGames=G.filter(z=>!z.m._nhl).map(z=>Object.assign(z.m,z.live?{score:'1:1'}:{}));state.r1049=Object.fromEntries(G.filter(z=>z.m._nhl).map(z=>['000000|'+z.m.home+'|'+z.m.away,{t:z.m.date+'T'+z.m.time+':00+09:00'}]));};const state={r841:{posts:[{picks:[{hk:'보스턴',ak:'보스턴2',odds:1.7}]}]}},of=m=>G.find(z=>z.m===m||z.m.home===m.home);
const P=new Function('Date','state','document','setView','r1387Games','r1181Ok','r1278Fill','r1228Final','r1383Of','r1279P','r1302Of','r1299Key','r1460Tag','r983Esc','r560N','location','r1293Off',src+';return {R1463,r1463List:()=>r1463List().flatMap(x=>x.rows),r1463Row,r1463Render};')(D,state,{getElementById:()=>1},()=>{},null,null,(m,F)=>F,m=>of(m).F,(m,F)=>of(m).p?{p:of(m).p}:null,()=>null,(m,F)=>of(m).p*F.o<.92,m=>m.home,()=>'',String,x=>x,{hash:''},()=>false);
G=[g('가','09:00',.58,1.7),g('나','09:00',.71,1.33),g('다','10:00',.62,1.4),g('라','10:30',.62,1.6),g('마','11:00',.55,1.8),g('바','12:00',.6,1.5),g('시작','07:30',.9,1.4),g('중계','09:00',.9,1.4,{live:1}),g('내일','23:00',.9,1.4,{m:{date:'2027-01-01'}}),g('대기','20:00',.9,0,{F:{pass:1,why:'⏳'}}),g('모름','20:00',0,1.5)];
let L=(put(),P.r1463List());assert.deepEqual(L.map(x=>x.m.home),['나','다','라','바','가'],'likeliest first, five at most, started · tomorrow · waiting · no chance left out');
G=G.slice(0,2).concat(G.slice(6));assert.equal((put(),P.r1463List()).length,2,'no filling up');
/* hockey: overseas odds when the card has none */
G=[g('보스턴','09:00',.6,0,{m:{_nhl:{},sport:'하키',league:'NHL'},F:{lab:'보스턴2 +1.5 플핸',k:'h'}})];L=(put(),P.r1463List());assert.equal(L[0].o,1.7);const h=P.r1463Row(L[0],0);assert.ok(h.includes('1.70배 (해외)')&&h.includes('60%')&&h.includes('보스턴2 +1.5 플핸'),h);
G=[g('나','09:00',.62,1.4)];assert.ok(P.r1463Row((put(),P.r1463List())[0],0).includes('배당 낮음'));G=[];put();const el={};P.r1463Render(el);assert.ok(el.innerHTML.includes('남은 경기가 없습니다')&&!/패스|쉬어/.test(el.innerHTML));
assert.ok(s.includes('if(R1463.on){r1463Render(el);return;}'));
/* the 💡 menu: hidden, its old doors open 경기분석, the code and data stay */
assert.ok(s.includes('<div class="r980Sec ana r1464">')&&s.includes('.r1464 #tabSteam{display:none!important}')&&s.includes('<button id="tabSteam"'));
const i=s.indexOf("if((v==='flow'||v==='pat')&&R1388C.on)v='steam';"),k=s.indexOf("if(v==='steam'&&R1464.on)v='ana';");assert.ok(i>0&&k>i);console.log('r1463 ok');
