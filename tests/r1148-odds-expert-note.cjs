// R1148: 배당분석 card gets a written 배당전문가 analysis like 클로드 결론, following the card's own 🎯 pick
const fs=require('fs'),path=require('path'),assert=require('assert');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
function grab(name,last){const i=last?src.lastIndexOf('function '+name+'('):src.indexOf('function '+name+'(');assert(i>=0,name);let d=0,j=src.indexOf('{',i);for(let k=j;k<src.length;k++){if(src[k]==='{')d++;else if(src[k]==='}'){d--;if(!d)return src.slice(i,k+1);}}}
const blk=src.slice(src.indexOf('const R1148={'),src.indexOf('function r1116Card(m){'));assert(blk.length>1000);assert(!blk.includes('`')&&!blk.includes('${')&&!blk.includes('\\'));
assert(src.includes("((typeof R1148!=='undefined'&&R1148.on)?r1148Note(m,R):r1093Note(m,M,OP))"));
const names=['r1077Mk','r1077Lab','r1077Pw','r1079Nv','r1080Phi','r1080Inv','r1080Pois','r1080Grid','r1080Base','r1080Sim','r1085Rows','r1116Core','r1116Pick','r1144ValM','r1086Grade','r1098Perf','r1148Pr','r1148Mc','r1148Note'];
const code=names.map(n=>grab(n,true)).join('\n');
const consts=['R1085','R1086','R1091','R1116','R1138','R1139','R1140','R1141','R1144','R1148'].map(n=>{const m=src.match(new RegExp('const '+n+'=\\{[^;]*?\\};'));assert(m,n);return m[0];}).join('');
const f=new Function('state',consts+'const e=s=>String(s??"").replace(/[&<>"\']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",\'"\':"&quot;","\'":"&#39;"}[c]));const r560N=x=>String(x);function r1138Sp(m){return String(m&&m.sport||"")+(/NBA/.test(String(m&&m.league||""))?" NBA":"");}'+code+';return {r1116Pick,r1148Note};');
const st={r1049:{}};const {r1116Pick,r1148Note}=f(st);
const game=(ml,pin,tot,totPin)=>({gmTs:'260150',no:1,home:'리버풀',away:'첼시',sport:'축구',date:'2026-12-14',marketRows:[{no:1,marketFamily:'MONEYLINE',choices:[{label:'승',odds:ml[0]},{label:'무',odds:ml[1]},{label:'패',odds:ml[2]}],precision:{history:[{prices:[{label:'승',odds:ml[0]+0.1}]}]}},{no:2,marketFamily:'TOTAL',line:2.5,choices:[{label:'언더',odds:tot[0]},{label:'오버',odds:tot[1]}]}],r1079:{ml:{pin,avg:pin.map(x=>x*1.02),n:12},tot:{'2.5':{pin:totPin,avg:totPin,n:10}}}});
// strong home favourite -> pick shown, note follows it
let m=game([1.45,4.2,6.5],[1.42,4.9,7.8],[2.0,1.75],[2.05,1.82]);let R=r1116Pick(m);assert(R.c,'expected a pick');let h=r1148Note(m,R);
console.log(R.c.lab,Math.round(R.P.p*100));console.log(h.replace(/<br>/g,'\n').replace(/<[^>]+>/g,' | ').replace(/( \| )+/g,' | '));
assert(h.includes('✅ 배당전문가 결론'));assert(h.includes('본전 적중률')&&h.includes('1만원당')&&h.includes('📝 한 줄 판정')&&h.includes('10,000번'));{const cc=h.split('✅ 배당전문가 결론')[1].split('r1049M')[0];assert(cc.includes('👉')&&cc.includes(R.c.lab)&&cc.includes('좋은 신호')&&cc.includes('⚠️'));assert(!cc.includes('본전')&&!cc.includes('1만원당')&&!cc.includes('%'),'결론 must not repeat report numbers');}assert(h.includes('이 경기 추천'));
// coin flip -> 쉬어 가기, no conflicting pick
m=game([2.6,3.2,2.7],[2.55,3.3,2.85],[1.85,1.9],[1.9,1.95]);R=r1116Pick(m);assert(!R.c);h=r1148Note(m,R);
console.log('---');console.log(h.replace(/<br>/g,'\n').replace(/<[^>]+>/g,' | ').replace(/( \| )+/g,' | '));
assert(h.includes('👉')&&h.includes('쉬어 가기'));
// domestic game, Betman odds only
m={gmTs:'260150',no:5,home:'SK',away:'KCC',sport:'농구',league:'KBL',marketRows:[{no:5,marketFamily:'MONEYLINE',choices:[{label:'승',odds:1.35},{label:'패',odds:2.6}]}],r1079:{}};R=r1116Pick(m);h=r1148Note(m,R);
console.log('---');console.log(h.replace(/<br>/g,'\n').replace(/<[^>]+>/g,' | ').replace(/( \| )+/g,' | '));assert(h.includes('해외 배당이 없어'));
console.log('r1148 ok');
