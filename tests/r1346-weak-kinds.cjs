// R1346 (형님 12/27 "알아서 제대로 고쳐"): perf.sh 가 약한 종류 픽을 언오버 비교 없이 못 올리게 하고, 카드에 쉬어가세요·출전 확인 안 됨 표시
const fs=require('fs'),os=require('os'),path=require('path'),{spawnSync}=require('child_process'),assert=require('assert/strict');
const sh=fs.readFileSync(__dirname+'/../tools/claude-picks/perf.sh','utf8'),i=sh.indexOf("node -e '"),j=sh.indexOf('picks.json"',i);const gate=sh.slice(i,j+11);
const W=fs.mkdtempSync(path.join(os.tmpdir(),'g'));fs.mkdirSync(W+'/b');
const run=(k,v,old)=>{fs.writeFileSync(W+'/a.json',JSON.stringify({['260153|'+k]:v}));fs.writeFileSync(W+'/b/picks.json',JSON.stringify({perf:old?{['260153|'+k]:old}:{}}));const r=spawnSync('bash',['-c','P='+W+'/a.json;W='+W+'\n'+gate],{encoding:'utf8',env:{...process.env,R1366_NOW:'1'}});return (r.status===0?'ok ':'no ')+r.stderr;};
const S='가나다라마바사아자차'.repeat(20)+' 배당 전문가 시각 60% ',N='보스턴 셀틱스|마이애미 히트',E='에버턴|풀럼',K='고양소노 스카이거너스|서울SK 나이츠';
const E1=(st,pk,o={})=>({d:'2026-12-28',rows:[['📊 시즌 순위',st],['b','b'],['c','c'],['d','d'],['e','e'],['🚨 변수','x'],['🧩 외국인 선수','외국인 변동 없음'],['🛡 픽 점검','흐름 ✓ · 결장 ✓ · 배당 ✓'],['📈 최근 흐름','x'],['🤝 상대 전적','x'],['🚑 결장·선발','x'],['🔍 일반승 검토','못 이기는 경우: 후반에 밀릴 때 · 언더/오버는 반반이라 승이 나음']],sum:S+Math.round(pk.p*100)+'%',how:[],fit:'x',fc:['ESPN','b','c','d'],pk,...o});
const B='가 1위 10승 3패',F='가 1위 10승2무3패',q=(f,l,p,ln=null)=>({f,ln,l,p});const no=/^no [\s\S]*R1346/,ok=/^ok/;
const T=[[N,B,q('MONEYLINE','승',.6),no],[N,B,q('MONEYLINE','패',.6),ok],[N,B,q('HANDICAP','승',.54,-3.5),no],[N,B,q('HANDICAP','승',.58,-3.5),ok],[N,B,q('TOTAL','언더',.53,220.5),ok],[E,F,q('MONEYLINE','패',.6),no],[E,F,q('MONEYLINE','승',.57),no],[E,F,q('MONEYLINE','승',.62),ok],[E,F,q('HANDICAP','승',.58,1),no],[E,F,q('HANDICAP','승',.64,1),ok],[E,F,q('TOTAL','오버',.55,2.5),ok],[E,F,q('TOTAL','오버',.52,2.5),no],[K,B,q('MONEYLINE','승',.56),ok]];
for(const [k,st,pk,want] of T)assert.match(run(k,E1(st,pk)),want,k+JSON.stringify(pk));
assert.match(run(E,E1(F,q('MONEYLINE','승',.57),{alt:'언더 2.5는 52%, 오버는 48%라 홈팀 승이 낫습니다'})),ok);assert.match(run(E,E1(F,q('MONEYLINE','승',.57),{alt:'그냥 홈팀이 더 강해 보여서 골랐습니다'})),no);
const o=E1(F,q('MONEYLINE','승',.57));assert.match(run(E,{...o,lu:{at:'20:50',ch:false,txt:'선발 예상대로'}},o),ok,'이미 있던 픽은 그대로');
const a=E1(B,q('MONEYLINE','패',.69));assert.match(run(N,{...a,lu:{at:'01:52',ch:false,txt:'새 공식 명단은 아직 못 읽었습니다. 데이비스 출전 미정'}},a),no);assert.match(run(N,{...a,lu:{at:'01:52',ch:false,txt:'새 공식 명단은 아직 못 읽었습니다. 데이비스 출전 미정',unc:'워싱턴 데이비스'}},a),ok);assert.match(run(N,{...a,lu:{at:'01:52',ch:false,txt:'공식 명단 01:45 확인 · 데이비스 출전 미정'}},a),ok);
const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8'),vm=require('vm'),c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);
c.v={d:'2026-12-28',rows:[['a','b']],lu:{at:'01:52',txt:'x',unc:'워싱턴 데이비스'}};assert.equal(vm.runInContext("r1049Clean({'260154|가|나':v})['260154|가|나'].lu.unc",c),'워싱턴 데이비스');
assert.ok(vm.runInContext("r1303Flags({v,f:'MONEYLINE',l:'패',ln:null,sp:'농구',d:'2026-12-28',hn:'가',an:'나'})",c).some(z=>z[0]==='U'&&/워싱턴 데이비스/.test(z[1])));
assert.ok(/const R1346=\{on:false/.test(src)&&src.includes("L.some(z=>z[0]==='U')"));fs.rmSync(W,{recursive:true});console.log('r1346 ok');
