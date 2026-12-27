// R1353: 12/28부터 국내농구·배구는 하이라이틀리 평균을 확률로 안 씀 + perf.sh 자체분석 검사
const fs=require('fs'),os=require('os'),path=require('path'),vm=require('vm'),{spawnSync}=require('child_process'),assert=require('assert/strict');
const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);
const st=d=>{const t=Date.parse(d+'T19:00:00+09:00');return [{r1074:{odds:[{sp:'bb',lg:'KBL',t,h:'KoGas',a:'Seoul Thunders',ml:[.35,20],tot:{},spr:{},at:t-36e5,n:20}]}},{league:'KBL',sport:'농구',date:d,time:'19:00',home:'대구한국가스공사',away:'서울삼성',marketFamily:'MONEYLINE'}];};
for(const [d,want] of [['2026-12-27',true],['2026-12-28',false]]){[c.s,c.m]=st(d);assert.equal(!!vm.runInContext('r1074Ov(s,m)',c),want,d);}
const sh=fs.readFileSync(__dirname+'/../tools/claude-picks/perf.sh','utf8'),i=sh.indexOf("node -e '"),j=sh.indexOf('picks.json"',i),gate=sh.slice(i,j+11),W=fs.mkdtempSync(path.join(os.tmpdir(),'g'));fs.mkdirSync(W+'/b');
const run=(k,v,old)=>{fs.writeFileSync(W+'/a.json',JSON.stringify({[k]:v}));fs.writeFileSync(W+'/b/picks.json',JSON.stringify({perf:old?{[k]:old}:{}}));const r=spawnSync('bash',['-c','P='+W+'/a.json;W='+W+'\n'+gate],{encoding:'utf8'});return (r.status===0?'ok ':'no ')+r.stderr;};
const K='260154|고양소노 스카이거너스|서울SK 나이츠',S='가나다라마바사아자차'.repeat(20)+' 배당 전문가 시각 57% ';
const E=(o={},x='워니 정상 출전',mw='12/1 88:80 소노 승')=>({d:'2026-12-28',rows:[['📊 시즌 순위','가 1위 10승 3패'],['📈 최근 흐름','b'],['🤝 상대 전적',mw],['🚑 결장·선발','없음'],['🧩 외국인 선수',x],['🚨 변수','x'],['🛡 픽 점검','흐름 ✓ · 결장 ✓ · 배당 ✓'],['🔍 일반승 검토','못 이기는 경우: 외곽이 안 터질 때 · 언더/오버는 반반이라 승이 나음']],sum:S,how:[],fit:'x',fc:['a','b','c','d'],pk:{f:'MONEYLINE',ln:null,l:'승',p:.57},...o});
assert.match(run(K,E()),/^ok/);assert.match(run(K,E({fc:['a','b']})),/R1353/);assert.match(run(K,E({},'SK 확인 안 됨')),/R1353/);assert.match(run(K,E({},undefined,'해외 배당 57%')),/R1353/);const e=E();e.rows.splice(2,1);assert.match(run(K,e),/상대 전적/);assert.match(run(K,E({fc:['a']}),E({fc:['a']})),/^ok/);assert.match(run(K,E({fc:['a','b'],d:'2026-12-27'})),/^ok/);
fs.rmSync(W,{recursive:true});console.log('r1353 ok');
