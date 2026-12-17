// R1189 (owner 12/17 23:09 "양팀득점 최대 5개까지만 나오게 해줘 확률 높은순으로 그리고 어제했던건 24시간뒤 초기화상태로 만들어줘")
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const src=s.match(/function r1009Render\(\)\{[\s\S]*?el\.innerHTML=h;\}/)[0];
const now=Date.now(),H=3600e3;const el={innerHTML:''};
const mk=(n,bt,dt,extra)=>({t:now+dt,h:'H'+n,a:'A'+n,lg:'L',bt,d:'2026-12-17',tm:'20:00',...extra});
const state={r1009:{},r1188:{hit:1,miss:0},r662:{posts:[]}};
[[1,.63,2*H],[2,.70,3*H],[3,.62,4*H],[4,.66,5*H],[5,.64,6*H],[6,.65,7*H],[7,.55,8*H],
 [8,.68,-23*H,{st:'hit',both:true,score:'2:1'}],[9,.90,-25*H,{st:'hit',both:true,score:'1:1'}],[10,.40,-30*H]].forEach(([n,bt,dt,x])=>state.r1009['k'+n]=mk(n,bt,dt,x));
const f=new Function('state','$','r983Esc','r560N','r950IsSoc','R1096','r1096End',src+';r1009Render();');
f(state,()=>el,x=>String(x),x=>x,()=>true,{on:true},()=>now+48*H);
const h=el.innerHTML;const box=h.split('📋')[0].split('⭐ 양팀득점 추천')[1];
const names=[...box.matchAll(/<b>(H[0-9]+) vs/g)].map(m=>m[1]);
// R1193: finished games (H8) go to ✅ 끝난 경기
assert.deepStrictEqual(names,['H2','H4','H6','H5','H1'],'5 likeliest, likeliest first: '+names);
assert(!h.includes('H9 vs')&&!h.includes('H10 vs'),'games more than 24h after kick-off are gone');
assert(h.includes('H8 vs')&&h.includes('H7 vs'),'yesterday within 24h stays; full list keeps all');
console.log('r1189 ok');
