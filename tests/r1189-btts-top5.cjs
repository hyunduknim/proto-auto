// R1189 (owner 12/17 23:09 "양팀득점 최대 5개까지만 나오게 해줘 확률 높은순으로 그리고 어제했던건 24시간뒤 초기화상태로 만들어줘")
// R1198 (owner 12/18 "맨밑에하지말고 옆에다가 점수결과후 적중낙첨표시"): finished games stay in 📋 with score then 적중 · R1193: finished games go to ✅ 끝난 경기 · R1194 (owner 12/18 03:35 "양팀득점 60이하는 안나오게"): rows showing 60% or less are left out · R1195 (owner 12/18 03:40 "아니오는 빼줘 예만 나오게 해줘"): 예 rows only
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const src=s.match(/function r1009Render\(\)\{[\s\S]*?el\.innerHTML=h;\}/)[0].replace('const R1213={on:true}','const R1213={on:false}');/* R1213 merged the boxes; this checks the old layout's rules */
const now=Date.parse('2026-12-17T18:51:00Z'),H=3600e3;class D extends Date{static now(){return now;}}/* 12/18 03:51 KST */const el={innerHTML:''};
const mk=(n,bt,dt,extra)=>({t:now+dt,h:'H'+n,a:'A'+n,lg:'L',bt,d:'2026-12-17',tm:'20:00',...extra});
const state={r1009:{},r1188:{hit:1,miss:0},r662:{posts:[{by:'claude',cautions:['⚽ 양팀득점 예 60% · H11 A11 접전','⚽ 양팀득점 예 66% · H2 A2','⚽ 양팀득점 아니오 70% · H3 A3']}]}};
[[1,.63,2*H],[2,.70,3*H],[3,.62,4*H],[4,.66,5*H],[5,.64,6*H],[6,.65,7*H],[7,.55,8*H],[11,.60,9*H],[12,.33,9*H],[13,.40,9*H],[14,.606,9*H],
 [8,.68,-2*H,{st:'hit',both:true,score:'2:1'}],[15,.58,-20*H,{st:'miss',both:false,score:'1:0'}],[16,.30,-21*H,{st:'hit',both:false,score:'1:0'}],[9,.90,-25*H,{st:'hit',both:true,score:'1:1'}],[10,.40,-30*H]].forEach(([n,bt,dt,x])=>state.r1009['k'+n]=mk(n,bt,dt,x));
const f=new Function('Date','state','$','r983Esc','r560N','r950IsSoc','R1096','r1096End',src+';r1009Render();');
f(D,state,()=>el,x=>String(x),x=>x,()=>true,{on:true},()=>now+48*H);
const h=el.innerHTML;const part=(a,b)=>h.split(a)[1].split(b)[0];const nm=t=>[...t.matchAll(/<b>(H[0-9]+) vs/g)].map(m=>m[1]);
assert.deepStrictEqual(nm(part('⭐ 양팀득점 추천','📋')),['H2','H4','H6','H5','H1'],'⭐ = 5 likeliest upcoming, likeliest first');
const rest=nm(part('📋','🤖'));assert(rest.includes('H14')&&rest.includes('H3'),'예 61%+ stay: '+rest);assert(!rest.includes('H12'),'아니오 67% gone: '+rest);assert(!part('📋','🤖').includes('아니오'),'no 아니오 rows in 📋');
assert(!rest.includes('H7')&&!rest.includes('H11')&&!rest.includes('H13'),'60% or less gone: '+rest);
assert(!h.includes('✅ 경기 결과')&&!h.includes('✅ 끝난 경기'),'R1198: no results box at the bottom');assert(rest.includes('H8')&&!rest.includes('H15')&&!rest.includes('H16'),'finished 예 61%+ stay in the list in place');assert(/H8 vs/.test(h)&&part('📋','🤖').includes('2:1 · ⭕ 적중'),'score first, then 적중 beside the game');
assert(!h.includes('H9 vs')&&!h.includes('H10 vs'),'games more than 24h after kick-off are gone');
const cl=part('🤖','zzz'+Math.random());assert(cl.includes('66%')&&!cl.includes('60%')&&!cl.includes('아니오'),'Claude rows at 60% or less gone');
console.log('r1189/r1194/r1195/r1198 ok');
