// R1309 (형님 12/25 04:47): 최종 픽 확률이 어디서 나온 숫자인지 표시
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const i=s.indexOf('const R1309={on:true};'),j=s.indexOf('function r1228Box(m){',i),b=s.slice(i,j);assert.ok(i>0&&!b.includes('`')&&!b.includes('\\'));
const mk=(f,src,sc)=>new Function('r1279P','r1085Rows','r704Of','r560N','r983Esc','state',b+';return {r1309Of,r1309Html};')((m,F)=>F.p,()=>({M:[{f:'MONEYLINE',ch:[{l:'패',f,fsrc:src}]}]}),()=>({cx:{score:sc}}),x=>x,x=>x,{});
const m={home:'LG',away:'가스공사'},F={f:'MONEYLINE',l:'패',p:.65,k:'w',kk:'s'};
let h=mk(.649,'베트맨',[56,44]).r1309Html(m,F);assert.ok(h.includes('베트맨 배당 기준')&&h.includes('LG 쪽이 앞섭니다 (56 : 44)'));
assert.equal(mk(.655,'해외 평균',[50,50]).r1309Of(m,F).t,'해외 배당 평균 기준');h=mk(.51,'베트맨',[44,56]).r1309Html(m,F);assert.ok(h.includes('클로드 판단')&&h.includes('베트맨 배당으로는 51%')&&!h.includes('앞섭니다'));
assert.equal(mk(.51,'피나클',[50,50]).r1309Of(m,{...F,kk:'a'}).t,'사이트 계산');assert.equal(mk(.5,'',null).r1309Of(m,{pass:1}),null);console.log('r1309 ok');
