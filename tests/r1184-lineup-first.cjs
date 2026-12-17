const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
const a=s.indexOf('const R1184={on:true,show'),b=s.indexOf('function r1116Card(m)',a);const blk=s.slice(a,b);assert.ok(!blk.includes('`')&&!blk.includes('${'));
const now=Date.now();const F=new Function('liveGameStartMs',blk+';return {r1184Wait,r1184Card};')(m=>m.t);
assert.ok(F.r1184Wait({sport:'축구',t:now+3*3600e3})>0);assert.equal(F.r1184Wait({sport:'축구',t:now+30*60000}),0);assert.equal(F.r1184Wait({sport:'농구',t:now+3*3600e3}),0);
assert.ok(F.r1184Card(now).includes('선발 명단 발표 후 공개'));
assert.ok(s.includes("if(R1184.on&&String(ms[0].sport||'')==='축구'&&now<t-R1184.lock)continue;"));
assert.ok(s.includes("function r1116Card(m){{const w84=r1184Wait(m);if(w84)return r1184Card(w84);}"));
console.log('r1184 ok');
