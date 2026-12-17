const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
// cleaner keeps lu
const a=s.indexOf('function r1049Clean(a)'),b=s.indexOf('\n',a);const clean=new Function(s.slice(a,b)+';return r1049Clean;')();
const o=clean({'260150|A|B':{d:'2026-12-18',rows:[['x','y']],sum:'s',fit:'A 승',pk:{f:'MONEYLINE',l:'승',p:.6,s:'중'},lu:{at:'04:05',ch:true,txt:'A 주전 3명 휴식',fit:'B +1 승',pk:{f:'HANDICAP',ln:-1,l:'패',p:.62,s:'중'}}}});
assert.equal(o['260150|A|B'].lu.pk.f,'HANDICAP');assert.equal(o['260150|A|B'].pk.f,'MONEYLINE');
// r1161Src prefers lu.pk
const k=s.indexOf('function r1161Src(');const src=new Function(s.slice(k,s.indexOf('\n',k))+';return r1161Src;')();
const r=src([],o,{gmTs:'260150',home:'A',away:'B',date:'2026-12-18',nos:[1]},'a');assert.equal(r.f,'HANDICAP');assert.equal(r.l,'패');
// box
const c=s.indexOf('function r1187Perf(m)'),d=s.indexOf('function r1160Note(',c);const F=new Function('state','r983Esc','liveGameStartMs','r560N',s.slice(c,d)+';return {r1187Box,r1187List};');
const st={r1049:o,markingGames:[{gmTs:'260150',home:'A',away:'B',date:'2026-12-18',time:'05:00'}]};const f=F(st,String,()=>Date.now()+3600e3,x=>x);
const h=f.r1187Box(st.markingGames[0]);assert.ok(h.includes('선발 확인 후 변경')&&h.includes('B +1 승')&&h.includes('미리 분석: A 승'),h);
assert.ok(f.r1187List().includes('A 주전 3명 휴식'));
console.log('r1187 ok');
