// R1160: 경기분석 card's 🤖 report follows the card's ⭐ pick and is built from the card's own numbers
const fs=require('fs'),path=require('path'),assert=require('assert');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
function grab(name,last){const i=last?src.lastIndexOf('function '+name+'('):src.indexOf('function '+name+'(');assert(i>=0,name);let d=0,j=src.indexOf('{',i);for(let k=j;k<src.length;k++){if(src[k]==='{')d++;else if(src[k]==='}'){d--;if(!d)return src.slice(i,k+1);}}}
const blk=src.slice(src.indexOf('const R1160={'),src.indexOf('function r953Story('));assert(blk.length>3000);assert(!blk.includes('`')&&!blk.includes('${')&&!blk.includes('\\'));
assert(src.includes("r953Story(m,cx,P,st)+(R1203.on?'':r977Chart(m))"));
const code=['r1080Pois','r1080Grid','r1148Pr','r1160Note'].map(n=>grab(n,true)).join('\n');
const f=new Function('X',"const R1160={on:true};const R1228={on:false};const r560N=x=>String(x);let PK=null,PF=null,SRC='';const r1117Pick=()=>PK,r1098Perf=()=>PF,r984Src=()=>SRC;"+code+";return {r1160Note,set:(a,b,c)=>{PK=a;PF=b;SRC=c;}};");
const {r1160Note,set}=f();
const txt=h=>h.replace(/<br>/g,'\n').replace(/<[^>]+>/g,' | ').replace(/( \| )+/g,' | ');
const mk=(f,ln,ch)=>{const x={f,ln,no:f==='MONEYLINE'?1:f==='HANDICAP'?2:3,ch:[]};x.ch=ch.map(c=>({...c,x}));return x;};
// soccer: card picks 셀타 +1 승 (handicap); Claude's how said 핸디 비추 -> report must follow the card
const ml=mk('MONEYLINE',0,[{l:'승',lab:'에스파뇰 승',o:2.9,pp:.31,ap:.32},{l:'무',lab:'무',o:3.1,pp:.30,ap:.30},{l:'패',lab:'셀타 승',o:2.4,pp:.39,ap:.38,mv:-.1}]);
const hc=mk('HANDICAP',-1,[{l:'승',lab:'에스파뇰 -1 승',o:2.4,pp:.37,ap:.36},{l:'패',lab:'셀타 +1 승',o:1.50,pp:.64,ap:.62,mv:-.05}]);
const tt=mk('TOTAL',2.5,[{l:'언더',lab:'언더 2.5',o:1.7,pp:.56,ap:.55},{l:'오버',lab:'오버 2.5',o:2.0,pp:.44,ap:.45}]);
const m={home:'에스파뇰',away:'셀타',sport:'축구',r555:{home:{n:5,w:1,d:2,l:2,st:'2연패'},away:{n:5,w:3,d:1,l:1}},r768:{inj:{h:[{n:'a'},{n:'b'},{n:'c'},{n:'d'}],a:[{n:'x',q:1}]}},_sim:{kind:'goal',lh:1.0,la:1.3,top:[[1,1,.12],[0,1,.10],[1,0,.09]]}};
const cx={score:[42,58],metrics:[{name:'평균 득점',ht:'1.0',at:'1.4'},{name:'평균 실점',ht:'1.6',at:'1.1'},{name:'경기당 득실차',ht:'-0.60',at:'+0.30'}]};
set({M:[ml,hc,tt],P:{p:.632,pm:.5,need:.6},c:hc.ch[1],lk:null},{rows:[['🤝 맞대결','최근 3번 셀타 2승'],['💹 배당','...']],sum:'핸디 비추, 언더 추천',how:[['일반승','셀타 우세'],['핸디','핸디 비추 — 값이 없음'],['언오버','언더 추천']]},'<div>🤝 셀타 쪽 우세 · 4곳 중 3곳</div>');
let h=r1160Note({},m,cx,{p3:[.3,.3,.4]});console.log(txt(h));
assert(h.includes('✅ 클로드 결론')&&h.includes('⭐ 셀타 +1 승 쪽입니다'));const top=h.split('✅ 클로드 결론')[0],con=h.split('✅ 클로드 결론')[1].split('클로드 현장 메모')[0];assert(!top.includes('적정 배당')&&!top.includes('경기력 점수')&&!top.includes('한 줄 판정'));assert(!con.includes('58 : 42')&&!con.includes('1:1(')&&!con.includes('셀타 +1 승 63%'));assert(!/핸디 비추/.test(h.split('클로드 현장 메모')[0]));
assert(h.includes('근거: ①')&&h.includes('빠질 확률 37%')&&h.includes('1만원당'));assert(h.includes('🎲 예상 스코어')&&h.includes('확정 결장'));assert(h.includes('클로드 현장 메모')&&h.includes('🤝 맞대결')&&!h.includes('💹'));
// locked pass: low odds -> 쉬어 가기 with the reason and numbers
const ml2=mk('MONEYLINE',0,[{l:'승',lab:'유벤투스 승',o:1.28,pp:.74,ap:.73},{l:'무',lab:'무',o:4.5,pp:.17,ap:.17},{l:'패',lab:'피사 승',o:9,pp:.09,ap:.1}]);
set({M:[ml2],P:{none:true,why:'low',top:{p:.74}},c:null,tc:ml2.ch[0],lk:{nw:'low'}},null,'');
h=r1160Note({},{home:'유벤투스',away:'피사',sport:'축구'},null,null);console.log('---');console.log(txt(h));
assert(h.includes('쉬어 가는')&&h.includes('1.28배로 너무 낮습니다')&&h.includes('이유: 배당이'));
// NBA total locked pick
const t3=mk('TOTAL',225.5,[{l:'언더',lab:'언더 225.5',o:1.62,pp:.58,ap:.57},{l:'오버',lab:'오버 225.5',o:1.9,pp:.42,ap:.43}]);
set({M:[t3],P:{},c:null,lk:{pk:'언더',fam:'TOTAL',ln:225.5,o:1.62,p:.58}},null,'');
h=r1160Note({},{home:'보스턴',away:'마이애미',sport:'농구',_sim:{kind:'pts',mu:4.2,mt:219,sd:12}},{metrics:[{name:'평균 득점',ht:'112',at:'105'},{name:'평균 실점',ht:'104',at:'109'}]},null);console.log('---');console.log(txt(h));
assert(h.includes('⭐ 언더 225.5 쪽입니다')&&h.includes('총점 약 219점'));
console.log('ok');
