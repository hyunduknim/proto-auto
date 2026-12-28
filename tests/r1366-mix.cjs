// R1366 (형님 12/28 "4시부터 진행"): 배당 6 : 경기력 4
const fs=require('fs'),cp=require('child_process'),assert=require('assert/strict'),os=require('os');
const sh=fs.readFileSync(__dirname+'/../tools/claude-picks/perf.sh','utf8');const i=sh.indexOf('/* R1366'),j=sh.indexOf('/* R1354 (형님');assert.ok(i>0&&j>i);
const run=(a,old,now)=>{const code='const a='+JSON.stringify(a)+',c={perf:'+JSON.stringify(old||{})+'};'+sh.slice(i,j).replace(/\\x27/g,"'")+';console.log("OK")';const f=os.tmpdir()+'/r1366.js';fs.writeFileSync(f,code);const r=cp.spawnSync('node',[f],{env:{...process.env,R1366_NOW:String(now||Date.UTC(2026,11,27,20))},encoding:'utf8'});return r.status===0?'OK':r.stderr;};
const K='260153|골든스테이트|미네소타',o=(f,ln,l,p,od,g,x)=>({f,ln,l,p,od,g,...(x?{x}:{})});
const mx=[o('HANDICAP',2.5,'승',.535,1.75,6),o('TOTAL',226.5,'오버',.587,1.76,5),o('TOTAL',226.5,'언더',.413,1.8,5),o('MONEYLINE',null,'패',.517,1.61,6)];
const E=(pk,m)=>({[K]:{d:'2026-12-28',pk,mx:m}});const ov={f:'TOTAL',ln:226.5,l:'오버'},hc={f:'HANDICAP',ln:2.5,l:'승'};
assert.equal(run(E(ov,mx)),'OK');assert.match(run(E(hc,mx)),/가장 높은 건 TOTAL/);assert.match(run(E(ov)),/mx 가 없음/);
assert.equal(run(E(ov),null,Date.UTC(2026,11,27,18)),'OK','4시 전에는 예전대로');assert.equal(run(E(ov,'배당 전')),'OK');
const m2=mx.map(x=>({...x}));m2[1].x='명단 확인 뒤 불가';assert.equal(run(E(hc,m2)),'OK');
const m3=mx.map(x=>({...x}));m3[0].g=9;assert.equal(run(E(hc,m3)),'OK','경기력이 크게 앞서면 뒤집힘');
assert.equal(run(E(ov),{[K]:{pk:ov}}),'OK','그대로인 옛 픽은 통과');
{const z=E(ov,mx);z[K].sum='배당이 낮습니다. 쉬는 게 낫습니다. 그래도 고르면 오버입니다.';assert.match(run(z),/쉬는 게 낫습니다/);}
{/* R1378: NBA 12/29 — Pinnacle 5, Betman 1, 경기력 4 */const m=[o('HANDICAP',2.5,'승',.52,1.92,5),o('TOTAL',220.5,'언더',.56,1.6,5)],h={f:'HANDICAP',ln:2.5,l:'승'},u={f:'TOTAL',ln:220.5,l:'언더'};const G=(k,d,pk)=>({[k]:{d,pk,mx:m}}),N=['260154|토론토|뉴올리언스','260154|토론토 랩터스|뉴올리언스 펠리컨스'];for(const k of N){assert.equal(run(G(k,'2026-12-29',u)),'OK');assert.match(run(G(k,'2026-12-29',h)),/가장 높은 건 TOTAL/);assert.equal(run(G(k,'2026-12-30',h)),'OK');}assert.equal(run(G('260154|부산 KCC|서울 SK','2026-12-29',h)),'OK');}
console.log('r1366 ok');
