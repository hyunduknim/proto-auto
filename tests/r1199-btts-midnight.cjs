// R1199 (owner 12/18 03:51 "날짜 바뀌면 빼줘"): 양팀득점 drops games from an earlier KST date at midnight, not 24h after kick-off
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const src=s.match(/function r1009Render\(\)\{[\s\S]*?el\.innerHTML=h;\}/)[0];const H=3600e3;
function run(nowIso,games){const now=Date.parse(nowIso);class D extends Date{static now(){return now;}}const el={innerHTML:''};const state={r1009:{},r1188:{},r662:{posts:[]}};
 games.forEach(([n,iso,x])=>state.r1009['k'+n]={t:Date.parse(iso),h:'H'+n,a:'A'+n,lg:'L',bt:.66,d:'',tm:'',...x});
 new Function('Date','state','$','r983Esc','r560N','r950IsSoc','R1096','r1096End',src+';r1009Render();')(D,state,()=>el,x=>String(x),x=>x,()=>true,{on:true},()=>now+48*H);
 return [...el.innerHTML.matchAll(/<b>(H[0-9]+) vs/g)].map(m=>m[1]);}
const fin={both:true,st:'hit',score:'2:1'};
// 12/18 03:51 KST: 12/17 05:00 KST finished game (22h ago) is gone; 12/18 01:00 finished stays; 12/18 05:00 upcoming stays
let v=run('2026-12-17T18:51:00Z',[[1,'2026-12-16T20:00:00Z',fin],[2,'2026-12-17T16:00:00Z',fin],[3,'2026-12-17T20:00:00Z']]);
assert(!v.includes('H1'),'yesterday game gone: '+v);assert(v.includes('H2')&&v.includes('H3'),'today games stay: '+v);
// 12/18 00:30 KST: game kicked off 12/17 23:30 still playing stays; yesterday 21:00 finished is gone; tonight 05:00 upcoming stays
v=run('2026-12-17T15:30:00Z',[[4,'2026-12-17T14:30:00Z'],[5,'2026-12-17T12:00:00Z',fin],[6,'2026-12-17T20:00:00Z']]);
assert(v.includes('H4'),'yesterday game still playing stays: '+v);assert(!v.includes('H5'),'yesterday finished gone: '+v);assert(v.includes('H6'),'early-morning upcoming stays: '+v);
// 3h after kick-off a yesterday game with no result is gone too
v=run('2026-12-17T18:00:00Z',[[7,'2026-12-17T14:30:00Z']]);assert(!v.includes('H7'),'yesterday game 3h+ with no result gone');
console.log('r1199 ok');
