// R1354: 일반승 픽은 한 번 더 검토해야 올라감 (260154회차부터)
const fs=require('fs'),os=require('os'),path=require('path'),{spawnSync}=require('child_process'),assert=require('assert/strict');
const sh=fs.readFileSync(__dirname+'/../tools/claude-picks/perf.sh','utf8'),i=sh.indexOf("node -e '"),j=sh.indexOf('picks.json"',i),gate=sh.slice(i,j+11),W=fs.mkdtempSync(path.join(os.tmpdir(),'g'));fs.mkdirSync(W+'/b');
const run=(k,v,old)=>{fs.writeFileSync(W+'/a.json',JSON.stringify({[k]:v}));fs.writeFileSync(W+'/b/picks.json',JSON.stringify({perf:old?{[k]:old}:{}}));const r=spawnSync('bash',['-c','P='+W+'/a.json;W='+W+'\n'+gate],{encoding:'utf8',env:{...process.env,R1366_NOW:'1'}});return (r.status===0?'ok ':'no ')+r.stderr;};

const N='260154|멤피스 그리즐리스|유타 재즈',F='260154|풀럼|첼시',S='가나다라마바사아자차'.repeat(20)+' 배당 전문가 시각 57% ',OK='못 이기는 경우: 후반 벤치가 밀릴 때 · 언더/오버는 반반이라 승이 나음';
const E=(pk,g='흐름 ✓ · 결장 ✓ · 배당 ⚠',w=OK,rank='1위 10승 3패',o={})=>({d:'2026-12-28',rows:[['📊 시즌 순위',rank],['📈 최근 흐름','b'],['🚨 변수','x'],['🏟 홈·원정','x'],['🗓 일정·체력','x'],['🛡 픽 점검',g],...(w?[['🔍 일반승 검토',w]]:[])],sum:S.replace('57%',Math.round(((o.lu&&o.lu.pk)||pk).p*100)+'% '+Math.round(pk.p*100)+'%'),how:[],fit:'x',fc:['a','b','c','d'],ex:(o.lu&&o.lu.pk||pk).l==='승'?[2,1]:(o.lu&&o.lu.pk||pk).f==='TOTAL'?[115,112]:[1,2],alt:'언더 50%라서 일반승이 더 낫다고 봅니다',pk,...o});
const ML=(l,p)=>({f:'MONEYLINE',ln:null,l,p}),T={f:'TOTAL',ln:220.5,l:'오버',p:.54};
assert.match(run(N,E(ML('패',.6))),/^ok/);assert.match(run(N,E(ML('패',.6),undefined,'')),/R1354/);
assert.match(run(N,E(ML('패',.6),'흐름 ⚠ · 결장 ✓ · 배당 ✓')),/흐름·결장 경고/);assert.match(run(N,E(ML('패',.6),'흐름 ✓ · 결장 ⚠ · 배당 ✓')),/흐름·결장 경고/);assert.match(run(N,E(ML('패',.53))),/55% 미만/);
assert.match(run(N,E(T,'흐름 ⚠ · 결장 ✓ · 배당 ✓','')),/^ok/,'언오버는 그대로');
const SR='1위 9승 3무 2패';assert.match(run(F,E(ML('패',.6),undefined,OK,SR)),/축구 원정팀/);assert.match(run(F,E(ML('승',.62),undefined,OK,SR)),/^ok/);
assert.match(run(N,E(T,undefined,'',undefined,{lu:{at:'2026-12-28T00:00:00Z',txt:'정상',ch:true,pk:ML('패',.6)}})),/lu\.pk/);
const e=E(ML('패',.6),undefined,'');assert.match(run(N,e,e),/^ok/,'이미 올라간 픽');assert.match(run(N.replace('154','153'),E(ML('패',.6),undefined,'')),/^ok/,'지금 회차는 그대로');
fs.rmSync(W,{recursive:true});console.log('r1354 ok');
