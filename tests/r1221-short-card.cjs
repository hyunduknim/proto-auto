// R1221 (owner 12/19 22:15 "경기분석 카드 글이 너무 길다 핵심만 줄여서"): open 결론 is 3 lines, the rest folds; 📈 is one folded line; 🧠 ⚠️ and market rows fold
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
const h=r1160Note({},m,cx,{p3:[.3,.3,.4]});
const open=h.split('<details')[0],c0=open.split('✅ 클로드 결론')[1]||'';
assert(c0.includes('⭐ 셀타 +1 승 쪽입니다')&&c0.includes('자신감')&&c0.includes('근거: ①')&&c0.includes('⚠️ 빠질 확률 37%'),'short 결론 on top');
assert(c0.split('<br>').length<=3,'three lines');
assert(!open.includes('🎲 예상 스코어')&&!open.includes('본전')&&!open.includes('클로드 현장 메모'),'details not open');
assert(h.includes('📋 분석 근거 자세히')&&h.includes('🎲 예상 스코어')&&h.includes('확정 결장')&&h.includes('💵 본전 계산')&&h.includes('클로드 현장 메모'),'details kept, folded');
const S=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
assert(S.includes("<details class=\"r985D r1221F\"><summary>📈 배당흐름 · "),'📈 folded');
assert(S.includes("'<br>⚠️ '")&&S.includes('주의할 점 · 시장별 가격'),'🧠 ⚠️ and market rows fold');
assert(S.includes("(open?' open':'')+'><summary>자세히</summary>'+((typeof R1238!=='undefined'&&R1238.on)?'':bf)+"),'벳페어 line in 자세히 (R1238 hides it while on)');
console.log('r1221 ok');
