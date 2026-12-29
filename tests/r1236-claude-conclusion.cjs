// R1236 (형님 12/21 13:31 "NBA NHL 국내경기 위주로 빡시게 분석"): non-soccer cards show Claude's written 경기력 분석 as the ✅ 클로드 결론 body
const fs=require('fs'),path=require('path'),assert=require('assert');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
function grab(name,last){const i=last?src.lastIndexOf('function '+name+'('):src.indexOf('function '+name+'(');assert(i>=0,name);let d=0,j=src.indexOf('{',i);for(let k=j;k<src.length;k++){if(src[k]==='{')d++;else if(src[k]==='}'){d--;if(!d)return src.slice(i,k+1);}}}
const code=['r1080Pois','r1080Grid','r1148Pr','r1160Note','r1235Sum'].map(n=>grab(n,true)).join('\n');
const mkF=on=>new Function('X',"const R1160={on:true};const R1228={on:false};const R1232={on:true};const R1235={on:true};const R1236={on:"+on+"};const r560N=x=>String(x);let PK=null,PF=null,SRC='';const r1117Pick=()=>PK,r1098Perf=()=>PF,r984Src=()=>SRC;"+code+";return {r1160Note,set:(a,b,c)=>{PK=a;PF=b;SRC=c;}};")();
const mk=(f,ln,ch)=>{const x={f,ln,no:f==='MONEYLINE'?1:f==='HANDICAP'?2:3,ch:[]};x.ch=ch.map(c=>({...c,x}));return x;};
const ml=mk('MONEYLINE',0,[{l:'승',lab:'KCC 승',o:2.15,pp:.41,ap:.41},{l:'패',lab:'LG 승',o:1.49,pp:.59,ap:.59}]);
const tt=mk('TOTAL',172.5,[{l:'언더',lab:'언더 172.5',o:1.77,pp:.5,ap:.5},{l:'오버',lab:'오버 172.5',o:1.75,pp:.5,ap:.5}]);
const sum='① 전력 비교: LG가 앞섭니다 (테스트문장A).\n② 결정 요소: 첫째, 마레이 골밑.\n③ 경기 흐름: 예상 LG 5점 차.\n배당 전문가 시각: 해외 평균 59% 같은 방향.';
const pf={rows:[['📈 최근 흐름','LG 7승3패'],['💹 배당','...']],sum,how:[['일반승','LG 승'],['핸디','반반'],['언오버','언더 조금']]};
const m={home:'KCC',away:'LG',sport:'농구',_sim:{kind:'pts',mu:-4,mt:166}};
const cx={score:[45,55],metrics:[{name:'평균 득점',ht:'84.9',at:'83.3'},{name:'평균 실점',ht:'89.9',at:'79.1'}]};
for(const on of [true,false]){const {r1160Note,set}=mkF(on);set({M:[ml,tt],P:{p:.6,pm:.58,need:.6},c:ml.ch[1],lk:null},pf,'');
const h=r1160Note({},m,cx,{});const c0=(h.split('✅ 클로드 결론')[1]||'').split('</p>')[0];
if(on){assert(c0.includes('테스트문장A')&&c0.includes('마레이 골밑')&&c0.includes('예상 LG 5점 차'),'Claude text is the 결론');assert(!c0.includes('배당 전문가 시각')&&!c0.includes('해외 평균 59%'),'odds paragraph stays out');assert(h.includes('📐 숫자로 본 비교')&&!h.includes('클로드 현장 메모'),'site numbers fold, no duplicate memo');}
else{assert(!c0.includes('테스트문장A')&&c0.includes('① 전력 비교: '),'R1235 as before');assert(h.includes('클로드 현장 메모'));}}
// soccer keeps the R1235 site lines
{const {r1160Note,set}=mkF(true);set({M:[ml,tt],P:{p:.6,pm:.58,need:.6},c:ml.ch[1],lk:null},pf,'');const h=r1160Note({},{...m,sport:'축구'},cx,{});const c0=(h.split('✅ 클로드 결론')[1]||'').split('</p>')[0];assert(!c0.includes('테스트문장A'),'soccer unchanged');}
assert(src.includes('sum:S(v.sum,3200)'),'longer 결론 kept');
console.log('r1236 ok');
// R1236b: scores like '84-74 승' stay as scores
{const i=src.indexOf('function r1234Fix');const j=src.indexOf('\n',i);const f=new Function('const R1400={on:false};'+src.slice(i,j)+';return r1234Fix;')();
assert(f('KCC 원정 84-74 승')==='KCC 원정 84-74 승','score kept');assert(f('휴스턴 -7.5 승')==='휴스턴 마핸 -7.5','handicap still renamed');console.log('r1236b ok');}
