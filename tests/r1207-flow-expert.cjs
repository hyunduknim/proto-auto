// R1207 (owner 12/18 23:58 "경기력분석안에 배당흐름 배당전문가판단 추가해줘"): the 경기분석 report box gets 📈 배당흐름 + 🧠 배당전문가 판단; no 피나클 words; picks untouched.
const fs=require('fs'),path=require('path'),assert=require('assert');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
function grab(name,last){const i=last?src.lastIndexOf('function '+name+'('):src.indexOf('function '+name+'(');assert(i>=0,name);let d=0,j=src.indexOf('{',i);for(let k=j;k<src.length;k++){if(src[k]==='{')d++;else if(src[k]==='}'){d--;if(!d)return src.slice(i,k+1);}}}
const page=src.indexOf('const INDEX=`');const a=src.indexOf('const R1207={on:true};');assert(a>page,'R1207 lives in the page');
const blk=src.slice(src.indexOf('/* R1207 (owner'),src.indexOf('function r953Story(m,cx,P,st)'));assert(!/`|\$\{|\\/.test(blk),'no template-breaking characters');
assert(src.includes("(typeof R1207!=='undefined'&&R1207.on&&typeof r1207Box==='function'?r1207Box(m,rec?c:null):'')+'</div>';}catch(_){return '';}}"),'box appended inside the 클로드 report');
const names=['r1077Mk','r1077Lab','r1077Pw','r1079Nv','r1080Phi','r1080Inv','r1080Pois','r1080Grid','r1080Base','r1080Sim','r1085Rows','r1116Core','r1116Pick','r1144ValM','r1086Grade','r1098Perf','r1148Pr','r1148Mc','r1148Note','r485FlowData','r1006Fam','r1006Tbl','r1006When','r1207Pick','r1207Flow','r1207Expert','r1207Box'];
const code=names.map(n=>grab(n,true)).join('\n');
const consts=['R1085','R1086','R1091','R1116','R1138','R1139','R1140','R1141','R1144','R1148','R1207'].map(n=>{const m=src.match(new RegExp('const '+n+'=\\{[^;]*?\\};'));assert(m,n);return m[0];}).join('');
const f=new Function('state',consts+'const R1161={on:true,from:0};function r1161Apply(){return {xi:0,l:"패",p:.5,cl:true};}function r1161Src(){return 1;}const e=s=>String(s??"").replace(/[&<>"\']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",\'"\':"&quot;","\'":"&#39;"}[c]));const r560N=x=>String(x);function r1138Sp(m){return String(m&&m.sport||"")+(/NBA/.test(String(m&&m.league||""))?" NBA":"");}'+code+';return {r1116Pick,r1207Pick,r1207Box};');
const {r1116Pick,r1207Pick,r1207Box}=f({r1049:{}});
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
assert(!h.includes('피나클')&&!h.includes('💰'),'no 피나클 on the 경기분석 card');assert(!h.includes('큰손 돈</em>'),'큰손 돈 row (피나클 vs others) dropped');
// card's ⭐ pick = other side -> says it differs
const other=R.M[0].ch.find(z=>z.l==='패');h=r1207Box(m,other);assert(h.includes('다릅니다')&&h.includes('참고만'));
// card rests (no ⭐) -> expert still shows its own view
h=r1207Box(m,null);assert(h.includes('배당만 보면')&&h.includes('쉬어 갑니다'));
// no Betman odds yet
h=r1207Box({home:'a',away:'b',sport:'축구',marketRows:[]},null);assert(h.includes('베트맨 배당이 나오면'));
console.log('r1207 ok');
