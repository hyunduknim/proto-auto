// R1213 (owner 12/19 07:25 "양팀득점이 3군데나 계산해있네? 하나로 합쳐줘"): one 양팀득점 list, one number (Pinnacle), one record
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const src=s.match(/function r1009Render\(\)\{[\s\S]*?el\.innerHTML=h;\}/)[0];
const now=Date.parse('2026-12-18T22:30:00Z'),H=3600e3;class D extends Date{static now(){return now;}}const el={innerHTML:''};
const mk=(n,bt,dt,extra)=>({t:now+dt,h:'H'+n,a:'A'+n,lg:'L',bt,d:'2026-12-19',tm:'20:00',...extra});
const state={r1009:{},r1188:{hit:5,miss:6},r662:{posts:[{by:'claude',cautions:['⚽ 양팀득점 예 69% · H8 vs A8 · 두 팀 모두 득점 흐름','⚽ 양팀득점 예 80% · H2 A2 · 클로드 메모','⚽ 양팀득점 아니오 70% · H3 A3 · 반대','⚽ 양팀득점 예 66% · H99 A99 · 없는 경기']}]}};
[[1,.63,2*H],[2,.70,3*H],[3,.62,4*H],[4,.66,5*H],[5,.64,6*H],[6,.65,7*H],[7,.55,8*H],[14,.606,9*H],[12,.33,9*H],
 [8,.69,-2*H,{st:'hit',both:true,score:'2:6'}],[15,.65,-3*H,{st:'miss',both:false,score:'2:0'}]].forEach(([n,bt,dt,x])=>state.r1009['k'+n]=mk(n,bt,dt,x));
new Function('Date','state','$','r983Esc','r560N','r950IsSoc','R1096','r1096End',src+';r1009Render();')(D,state,()=>el,x=>String(x),x=>x,()=>true,{on:true},()=>now+48*H);
const h=el.innerHTML;
assert.strictEqual((h.match(/class="r1002L/g)||[]).length,1,'one box');assert(!h.includes('📋')&&!h.includes('🤖 클로드 디테일'),'no 📋 / 🤖 boxes');
assert.strictEqual((h.match(/적중 [0-9]+낙첨/g)||[]).length,1,'one record');assert(h.includes('5적중 6낙첨</b> (45%)'),'lasting ⭐ record');
const rows=h.split('<div class="r1009R').slice(1);const nm=r=>(r.match(/<b>(H[0-9]+) vs/)||[])[1];
assert.deepStrictEqual(rows.map(nm),['H2','H8','H4','H15','H6','H5','H1','H3','H14'],'예 61%+ by %: '+rows.map(nm));
const star=rows.filter(r=>r.startsWith(' r1213S')).map(nm);assert.deepStrictEqual(star.sort(),['H1','H2','H4','H5','H6'].sort(),'⭐ = 5 likeliest upcoming 62%+');
const r2=rows.find(r=>nm(r)==='H2');assert(r2.includes('예 70%')&&!r2.includes('80%')&&r2.includes('🤖 클로드: 클로드 메모'),'Pinnacle % with Claude note');
const r8=rows.find(r=>nm(r)==='H8');assert(r8.includes('2:6 · ⭕ 적중')&&r8.includes('⭐ 추천했던 경기')&&r8.includes('두 팀 모두 득점 흐름'),'finished row');
assert(!h.includes('반대')&&!h.includes('없는 경기'),'Claude 아니오 / unmatched notes dropped');assert(!rows.some(r=>r.includes('아니오')),'예 only');
console.log('r1213 ok');
// card line: ⭐ only for the same 5 games the list stars
{const fn=s.match(/function r1213Top\(st\)\{[\s\S]*?\n/)[0]+s.match(/function r1188Card\(st,m\)\{[\s\S]*?catch\(_\)\{return '';\}\}/)[0]+s.match(/function r1188Line\(bt,star\)\{[\s\S]*?<\/div>';\}/)[0];
const st={r1009:{},r898:{}};[[1,.63,2*H],[2,.70,3*H],[3,.62,4*H],[4,.66,5*H],[5,.64,6*H],[6,.65,7*H],[8,.69,-2*H,{st:'hit',both:true}]].forEach(([n,bt,dt,x])=>{st.r1009['g'+n+'|H'+n+'|A'+n]={t:now+dt,bt,...x};st.r898['g'+n+':1']={bt};});
const card=new Function('Date','R1096','r1096End','r898Of',fn+';return r1188Card;')(D,{on:true},()=>now+48*H,(S,m)=>S.r898[m.gmTs+':1']);
const c=n=>card(st,{sport:'축구',gmTs:'g'+n,home:'H'+n,away:'A'+n});
assert(c(2).includes('⭐ 추천')&&c(1).includes('예 63%')&&c(1).includes('⭐ 추천'),'top 5 starred');assert(!c(3).includes('⭐'),'62% not in top 5: no star on card');assert(c(8).includes('⭐ 추천했던 경기'),'finished');}
console.log('r1213 card ok');
{const fn=s.match(/function r1213Top\(st\)\{[\s\S]*?\n/)[0]+s.match(/function r1188Card\(st,m\)\{[\s\S]*?catch\(_\)\{return '';\}\}/)[0]+s.match(/function r1188Line\(bt,star\)\{[\s\S]*?<\/div>';\}/)[0];
const card=new Function('Date','R1096','r1096End','r898Of',fn+';return r1188Card;')(D,{on:true},()=>now+48*H,()=>({bt:.66}));const c=card({r1009:{}},{sport:'축구',gmTs:'j',home:'J',away:'K'});assert(c.includes('예 66%')&&!c.includes('⭐'),'not on the list: % but no star');}
console.log('r1213 unlisted ok');
