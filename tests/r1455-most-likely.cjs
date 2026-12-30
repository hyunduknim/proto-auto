// R1455 (형님 12/30 "안틀릴방법을 듀엣이 보고 찾아봐"): from 12/31 the pick is the most likely option, nothing banned
const fs=require('fs'),cp=require('child_process'),assert=require('assert/strict'),os=require('os');
const sh=fs.readFileSync(__dirname+'/../tools/claude-picks/perf.sh','utf8'),i=sh.indexOf('/* R1366'),j=sh.indexOf('/* R1354 (형님');assert.ok(i>0&&j>i&&!sh.slice(i,j).includes("'"));
const run=(a,off)=>{const f=os.tmpdir()+'/r1455-'+process.pid+'.js';fs.writeFileSync(f,'const a='+JSON.stringify(a)+',c={perf:{}};'+sh.slice(i,j).replace(/\\x27/g,"'")+';console.log("OK")');const r=cp.spawnSync('node',[f],{env:{...process.env,R1366_NOW:String(Date.UTC(2026,11,30,12)),R1455_OFF:off?'1':''},encoding:'utf8'});return r.status===0?'OK':r.stderr;};
const o=(f,ln,l,p,od,g,x)=>({f,ln,l,p,od,g,...(x?{x}:{})}),K='260155|댈러스 매버릭스|시카고 불스',E=(pk,m,d)=>({[K]:{d:d||'2026-12-31',pk,mx:m,rows:[]}});
const W={f:'MONEYLINE',ln:null,l:'승'},U={f:'TOTAL',ln:225.5,l:'언더'},H={f:'HANDICAP',ln:-3.5,l:'패'};
const m=[o('MONEYLINE',null,'승',.62,1.45,4),o('TOTAL',225.5,'언더',.54,1.78,8),o('TOTAL',225.5,'오버',.46,1.8,3),o('HANDICAP',-3.5,'패',.53,1.8,7)];
assert.equal(run(E(W,m)),'OK','NBA 홈 일반승도 됨');assert.match(run(E(U,m)),/R1455.*MONEYLINE/);assert.notEqual(run(E(W,m),true),'OK','끄면 예전 방식');
const t=m.map(x=>({...x}));t[0].x='주포 결장으로 질 것으로 봄';assert.equal(run(E(U,t)),'OK','2점 안쪽은 분석 점수로');assert.match(run(E(H,t)),/R1455.*TOTAL/);assert.match(run(E(W,t)),/R1455/);
t[0].x='NBA 홈팀 일반승은 빼는 규칙';assert.match(run(E(U,t)),/예상 점수나 명단/);t[0].x='x';assert.match(run(E(U,t)),/이유를 글로/);const lo=m.map(x=>({...x}));lo[0].od=1.28;assert.equal(run(E(U,lo)),'OK','1.31 아래는 빼고');
const s=[o('MONEYLINE',null,'패',.6,1.44,5),o('TOTAL',2.5,'언더',.52,1.75,6)];assert.equal(run({'260155|헐 시티|리즈 유나이티드':{d:'2026-12-31',pk:{f:'MONEYLINE',ln:null,l:'패'},mx:s,rows:[['순위','헐 5승 3무']]}}),'OK','축구 원정 일반승도 됨');
console.log('r1455 ok');
