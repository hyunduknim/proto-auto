const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('자동마킹.js','utf8');
const a=src.indexOf('const R1128={on:false,k:2};'),b=src.indexOf('function r841Summary(state){');
const ctx=vm.createContext({});vm.runInContext(src.slice(a,b).replace('const R1128','var R1128'),ctx);
const pk=(hk,ak,fam,side,p,st,pick)=>({hk,ak,fam,side,p,st,pick:pick||'',line:fam==='TOTAL'?5.5:-1.5,odds:1.5,t:0});
const state={r1049:{'000000|필라델피아|캘거리':{rows:[['🗓 일정','캘거리 12/10 아일랜더스 원정 뒤 연전(백투백)']],sum:'클로드 일반승 확률 필라델피아 54% — 자신감 낮음.'},'000000|새너제이|LA 킹스':{rows:[],sum:'클로드 일반승 확률 새너제이 58%'}}};
// 핸디 never chosen; one per game; b2b team skipped; Claude disagreeing skipped
const picks=[pk('A','B','HANDICAP','h',.8),pk('필라델피아','캘거리','MONEYLINE','a',.75),pk('새너제이','LA 킹스','MONEYLINE','a',.74),pk('C','D','TOTAL','h',.7,null,'언더'),pk('C','D','MONEYLINE','h',.69),pk('E','F','MONEYLINE','h',.66)];
const L=vm.runInContext('r1128Pick',ctx)(state,picks,true);
assert.equal(JSON.stringify(L.map(o=>o.i)),'[3,5]');
const S=vm.runInContext('r1128Sum',ctx)(state,[{day:'2026-12-12',picks},{day:'2026-12-10',picks:[pk('A','B','HANDICAP','h',.9,'miss'),pk('C','D','TOTAL','h',.7,'hit'),pk('E','F','MONEYLINE','h',.6,'miss')]}],'2026-12-12');
assert.equal(JSON.stringify(S.rec),JSON.stringify({n:2,hit:1,n1:1,hit1:1}));
assert.equal(JSON.stringify(S.lock.map(o=>o.i)),'[3,5]');assert.ok(S.b2b[1]&&S.b2b[1][0]==='캘거리');
console.log('r1128 ok');
