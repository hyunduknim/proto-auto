// R1301 (owner 12/24 13:27): a missed last-5-minutes refresh must not drop a game from the ⭐/🎯 record
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const a=s.indexOf('const R1301={'),b=s.indexOf('\nconst R1144=',a);const F=new Function('r1284Old',s.slice(a,b)+';return {r1301Up,r1301Fill};')(()=>null);
const t=Date.parse('2026-12-25T09:00:00+09:00'),x=h=>({date:'2026-12-25',time:'09:00',home:h}),B={L:{done:{n:1}},W:{a:x('a'),done:x('d')}};
F.r1301Up(B,t-60000);assert.ok(!B.L.a&&B.W.a,'waits for the start');assert.ok(!B.W.done);F.r1301Up(B,t+60000);assert.ok(B.L.a&&!B.W.a);assert.deepEqual(B.L.done,{n:1});
const C={L:{},W:{a:x('a')}};F.r1301Up(C,t+30*3600e3);assert.ok(!C.L.a&&!C.W.a,'too old');
assert.ok(F.r1301Fill({date:'2026-12-24',home:'올랜도 매직'})&&!F.r1301Fill({date:'2026-12-25',home:'올랜도 매직'}));
for(const f of ['r1116Step','r1117Step']){const i=s.indexOf('function '+f+'(state'),z=s.slice(i,s.indexOf('\nfunction ',i+10));assert.ok(z.includes('if(soft){B.W[k]=rec;continue;}')&&z.includes('r1301Up(B,now)'),f);}
console.log('r1301 ok');
