const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync('자동마킹.js','utf8');
assert.ok(src.includes('그날 첫 경기 1시간 15분 전쯤 피나클 배당과 경기력을 보고'),'header text');
assert.ok(!src.includes('매일 오전 7시에 피나클 배당으로 계산한 59%'),'old header gone');
const m=src.match(/function r1182Wait\(X\)\{[\s\S]*?\n/);assert.ok(m,'fn');
const RealNow=Date.now;
function run(nowIso,X){Date.now=()=>Date.parse(nowIso);try{return new Function(m[0]+';return r1182Wait;')()(X);}finally{Date.now=RealNow;}}
// today 12/17 KST, first game 09:40 KST (00:40Z), now 08:04 KST
assert.equal(run('2026-12-16T23:04:00Z',{audit:{status:'IDLE',first:'2026-12-17T00:40:00.000Z'}}),'오늘 첫 NHL 경기는 09:40 (해외 배당 자료 기준)이라, 추천은 08:25쯤 올라옵니다.');
// late first game 11:00 KST -> 09:00 cap
assert.equal(run('2026-12-16T22:00:00Z',{audit:{first:'2026-12-17T02:00:00.000Z'}}),'오늘 첫 NHL 경기는 11:00 (해외 배당 자료 기준)이라, 추천은 09:00쯤 올라옵니다.');
// past post time, not posted yet
assert.ok(run('2026-12-16T23:30:00Z',{audit:{first:'2026-12-17T00:40:00.000Z'}}).includes('계산하고'));
assert.ok(run('2026-12-16T23:30:00Z',{audit:{status:'SKIP'}}).includes('쉽니다'));
assert.ok(run('2026-12-16T15:30:00Z',{audit:{}}).includes('1시간 15분 전쯤'));
console.log('r1182 ok');
