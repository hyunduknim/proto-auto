// R1207 (owner 12/18 23:58 "경기력분석안에 배당흐름 배당전문가판단 추가해줘"): the 경기분석 report box gets 📈 배당흐름 + 🧠 배당전문가 판단; picks untouched. 12/19 00:12 owner "피나클도 넣기": 피나클 table + 피나클 words come back in these two boxes only.
const fs=require('fs'),path=require('path'),assert=require('assert');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
function grab(name,last){const i=last?src.lastIndexOf('function '+name+'('):src.indexOf('function '+name+'(');assert(i>=0,name);let d=0,j=src.indexOf('{',i);for(let k=j;k<src.length;k++){if(src[k]==='{')d++;else if(src[k]==='}'){d--;if(!d)return src.slice(i,k+1);}}}
const page=src.indexOf('const INDEX=`');const a=src.indexOf('const R1207={on:true};');assert(a>page,'R1207 lives in the page');
const blk=src.slice(src.indexOf('/* R1207 (owner'),src.indexOf('function r953Story(m,cx,P,st)'));assert(!/`|\$\{|\\/.test(blk),'no template-breaking characters');
assert(src.includes("(typeof R1207!=='undefined'&&R1207.on&&typeof r1207Box==='function'?r1207Box(m,rec?c:null):'')+'</div>';}catch(_){return '';}}"),'box appended inside the 클로드 report');
const names=['r1077Mk','r1077Lab','r1077Pw','r1079Nv','r1080Phi','r1080Inv','r1080Pois','r1080Grid','r1080Base','r1080Sim','r1085Rows','r1116Core','r1116Pick','r1144ValM','r1086Grade','r1098Perf','r1148Pr','r1148Mc','r1148Note','r485FlowData','r1006Fam','r1006Tbl','r1006When','r1207Pick','r1207Lean','r1028Pin','r1207Pin','r1207Flow','r1207Expert','r1207Box'];
const code=names.map(n=>grab(n,true)).join('\n');
const consts=['R1085','R1086','R1091','R1116','R1138','R1139','R1140','R1141','R1144','R1148','R1207','R1214'].map(n=>{const m=src.match(new RegExp('const '+n+'=\\{[^;]*?\\};'));assert(m,n);return m[0];}).join('');
const f=new Function('state',consts+'const R1228={on:false};const R1161={on:true,from:0};function r1161Apply(){return {xi:0,l:"패",p:.5,cl:true};}function r1161Src(){return 1;}const e=s=>String(s??"").replace(/[&<>"\']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",\'"\':"&quot;","\'":"&#39;"}[c]));const r560N=x=>String(x);function r1138Sp(m){return String(m&&m.sport||"")+(/NBA/.test(String(m&&m.league||""))?" NBA":"");}'+code+';return {r1116Pick,r1207Pick,r1207Box,r1207Pin};');
const {r1116Pick,r1207Pick,r1207Box,r1207Pin}=f({r1049:{},r977:{'260150:1':{l:['승','무','패'],h:[[29700000,.66,.24,.15],[29700060,.70,.22,.13]]}}});
const T=Date.parse('2026-12-18T05:00:00Z');
const hist=(a,b)=>({observedAt:new Date(T+3600e3).toISOString(),history:[{at:new Date(T).toISOString(),prices:a},{at:new Date(T+3600e3).toISOString(),prices:b}]});
const m={gmTs:'260150',no:1,home:'리버풀',away:'첼시',sport:'축구',date:'2026-12-19',marketRows:[
 {no:1,marketFamily:'MONEYLINE',choices:[{label:'승',odds:1.45},{label:'무',odds:4.2},{label:'패',odds:6.5}],precision:hist([{label:'승',odds:1.55},{label:'무',odds:4.0},{label:'패',odds:6.0}],[{label:'승',odds:1.45},{label:'무',odds:4.2},{label:'패',odds:6.5}])},
 {no:2,marketFamily:'TOTAL',line:2.5,choices:[{label:'언더',odds:2.0},{label:'오버',odds:1.75}]}],
 r1079:{ml:{pin:[1.42,4.9,7.8],avg:[1.45,5.0,7.9],n:12},tot:{'2.5':{pin:[2.05,1.82],avg:[2.05,1.82],n:10}}}};
// R1161 would force Claude's pick (첼시) in r1116Pick; the expert view must ignore it and stay odds-only
assert.strictEqual(r1116Pick(m).c&&r1116Pick(m).c.l,'패');const E=r1207Pick(m);assert(E.c&&E.c.l==='승','odds-only pick is the favourite');
const txt=h=>h.replace(/<br>/g,'\n').replace(/<[^>]+>/g,' | ').replace(/( \| )+/g,' | ');
// card's ⭐ pick = same side
const R=r1207Pick(m);let h=r1207Box(m,R.c);console.log(txt(h));
assert(h.includes('📈 배당흐름')&&h.includes('일반승 · 변동 1회')&&h.includes('승 1.55→1.45')&&h.includes('⭐ 픽 배당 내려감'),'flow');
assert(h.includes('🇰🇷 베트맨')&&h.includes('<table>'),'flow table');assert(h.includes('언오버 2.5 · 변동 0회'),'unmoved market listed');
assert(h.includes('🧠 배당전문가 판단')&&h.includes('같은 쪽')&&h.includes('✅ 배당전문가 결론')&&h.includes('리포트 자세히'),'expert');
assert(h.includes('🌍 피나클 (해외)'),'피나클 table in the flow box');assert(h.includes('피나클 배당 1.42'),'피나클 named in the expert view');assert(h.includes('큰손 돈'),'큰손 돈 row back');assert(!h.includes('💰'),'💰 only when Betman really beats the 피나클 fair price (here 1.45 < 1.47)');
// card's ⭐ pick = other side -> says it differs
const other=R.M[0].ch.find(z=>z.l==='패');h=r1207Box(m,other);assert(h.includes('다릅니다')&&h.includes('참고만'));
// card rests (no ⭐) -> expert still shows its own view
h=r1207Box(m,null);assert(h.includes('배당만 보면')&&h.includes('쉬어 갑니다'));
// no Betman odds yet
h=r1207Box({home:'a',away:'b',sport:'축구',marketRows:[]},null);assert(r1207Box(m,R.c).split('🌍 피나클 (해외)').length===2,'one 피나클 table (only the moneyline has history)');assert(h.includes('베트맨 배당이 나오면'));
// R1214b (owner 12/19 14:01 "배당에대해선 아무것도 없고 그냥 경기력분석만 따라가는것만"): the open 결론 shows odds reasons, no 경기력 tag, and the ⭐ comparison sits at the bottom as 참고
{const hb=r1207Box(m,R.c),xb=hb.slice(hb.indexOf('🧠 배당전문가 판단'));assert(xb.includes('① 확률')&&xb.includes('② 가격')&&xb.includes('③ 흐름')&&xb.includes('피나클 1.52→1.43배'),'odds reasons');assert(!xb.includes('경기력 분석')&&!xb.includes('좋은 신호'),'no 경기력 tags');assert(xb.indexOf('참고 · ')>xb.indexOf('✅ 배당전문가 결론'),'⭐ comparison at the bottom');}
// R1214: a game under the strict ⭐ bar gets a weak lean instead of 쉬어 가기 (KBL-like 2-way 일반승 59% at 1.50)
const k={gmTs:'260151',no:1,home:'KCC',away:'모비스',sport:'농구',date:'2026-12-19',marketRows:[
 {no:1,marketFamily:'MONEYLINE',choices:[{label:'승',odds:1.50},{label:'패',odds:2.13}]},
 {no:2,marketFamily:'TOTAL',line:172.5,choices:[{label:'언더',odds:1.76},{label:'오버',odds:1.76}]}],
 r1079:{ml:{pin:[1.62,2.3],avg:[1.64,2.25],n:8},tot:{'172.5':{pin:[1.95,1.87],avg:[1.95,1.87],n:8}}}};
const RK=r1207Pick(k);assert(RK.P.lean&&RK.c&&RK.c.l==='승','lean to the likelier side');
h=r1207Box(k,null);console.log(txt(h).slice(0,700));
assert(!h.includes('👉 <b>쉬어 가기</b>'),'no 쉬어 가기');assert(h.includes('약한')&&h.includes('추천 기준 아래'),'weak lean wording');assert(h.includes('자신감 낮음'),'low confidence');assert(h.includes('배당전문가 쪽 (약한 우세)'),'market row');
// coin flip everywhere -> still 쉬어 가기
const fz={gmTs:'260152',no:1,home:'A',away:'B',sport:'농구',date:'2026-12-19',marketRows:[{no:1,marketFamily:'MONEYLINE',choices:[{label:'승',odds:1.80},{label:'패',odds:1.80}]}],r1079:{ml:{pin:[1.95,1.95],avg:[1.95,1.95],n:8}}};
assert(!r1207Pick(fz).c,'50:50 stays 쉬어 가기');assert(r1207Box(fz,null).includes('쉬어 가기'));
console.log('r1207 ok');
