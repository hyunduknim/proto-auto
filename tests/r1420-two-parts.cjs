// R1420 (형님 12/29 18:37 "경기력분석 배당분석 새롭게 제대로 디테일하게 다시 만들어주기"): 🏟 경기력 분석 + 💰 배당 분석, new on the card and in the written entries
const fs=require('fs'),os=require('os'),path=require('path'),cp=require('child_process'),assert=require('assert/strict');const R=path.join(__dirname,'..'),s=fs.readFileSync(R+'/자동마킹.js','utf8');
// 1. official last games for a list of teams
const i=s.indexOf('function r1420Pub('),j=s.indexOf('\n/* R1389',i);assert(i>0&&j>i);
const pre=s.slice(s.lastIndexOf('\n/* R1420',i),i);assert(pre.length>50);
assert(s.includes("'/api/r1420'"),'route');assert(s.includes('r1420Html(m,'),'card');assert(/r1420Load\(all\)/.test(s),'loader');
// 2. page part is one parsable piece
const a=s.indexOf('const R1420={on:true}'),b=s.indexOf('function r953Story0(',a);assert(a>0&&b>a);const page=s.slice(a,b);assert(!/`|\$\{/.test(page),'page code sits in a template');new Function(page);
const C=new Function('r560N','r983Esc','r1370Grp','r1357T',page+';return {r1420Tgt,r1420Line,r1420St,r1420Pay,r1420Nm}')(x=>x,x=>String(x),()=>'축구',x=>x);
const m={home:'버밍엄 시티',away:'카디프 시티',sport:'축구'};
assert.deepEqual(C.r1420Tgt(m,{f:'HANDICAP',l:'패',ln:-1,lab:'x'}),{k:'H',s:'a',own:1});
const L=C.r1420Line(m,{ex:[1.6,1.3]},{k:'H',s:'a',own:1});assert(/카디프 승리·무승부/.test(L)&&!/1골 차 패배/.test(L),'a one-goal loss is 핸디 무승부 = lost');
assert(/2골 차 이상 승리/.test(C.r1420Line(m,{ex:[2,1]},{k:'H',s:'h',own:-1})));assert(/3골 이하|2골 이하/.test(C.r1420Line(m,{ex:[1,1]},{k:'T',l:'언더',ln:2.5})));
assert.equal(C.r1420St(m,{pk:{f:'TOTAL',l:'언더',ln:2.5}},{f:'TOTAL',l:'언더',ln:2.5,lab:''}).same,true);assert.equal(C.r1420St(m,{pk:{f:'TOTAL',l:'언더',ln:2.5}},{f:'TOTAL',l:'오버',ln:2.5,lab:''}).same,false);
// 3. perf.sh: what it takes and what it sends back
const sh=fs.readFileSync(R+'/tools/claude-picks/perf.sh','utf8'),x=sh.indexOf("node -e '")+9,code=sh.slice(x,sh.indexOf("'",x)),W=fs.mkdtempSync(os.tmpdir()+'/r1420-');fs.writeFileSync(W+'/n.cjs',code.replace('process.argv.slice(1)','process.argv.slice(2)'));
const run=v=>{fs.writeFileSync(W+'/p.json',JSON.stringify({'000000|몬트리올|콜럼버스':v}));fs.writeFileSync(W+'/c.json','{"perf":{}}');const r=cp.spawnSync('node',[W+'/n.cjs',W+'/p.json',W+'/c.json'],{encoding:'utf8',env:{...process.env,R1400_HW:R+'/tools/claude-picks/hc_words.cjs'}});return {ok:r.status===0,err:r.stderr,o:JSON.parse(fs.readFileSync(W+'/c.json')).perf['000000|몬트리올|콜럼버스']};};
const d=new Date(Date.now()+9*3600e3).toISOString().slice(0,10),D=d>'2026-12-30'?d:'2026-12-30',base=()=>({d:D,rows:[['📈 최근 흐름','가'],['🏠 홈·원정','나'],['🥅 득실','다'],['🥅 선발 골리','라'],['🚑 결장·선발','마'],['🚨 변수','없음'],['🛡 픽 점검','흐름 ✓ · 결장 ✓ · 배당 ✓']],how:[['일반승','a'],['핸디','b'],['언오버','c']],edge:'비슷',fit:'언더 6.5 — 6골 이하면 적중',ex:[2.6,2.5],fc:['x'],
pf:{h:'두 팀 모두 골이 적은 편입니다',why:[['공격','몬트리올은 최근 5경기에서 9골에 그쳤습니다.'],['수비','콜럼버스는 최근 5경기에서 11골만 내줬습니다.'],['골리','두 팀 모두 주전 골리가 나올 차례입니다.']],risk:'초반에 골이 나오면 경기가 열릴 수 있습니다.'},
od:{h:'피나클 배당은 아직 안 나왔습니다',why:[['가격','피나클 배당은 경기 하루 전부터 들어옵니다.'],['다른 선택','승패는 양 팀이 팽팽해서 골 수를 골랐습니다.']]}});
let r=run(base());assert(r.ok,r.err);assert(/^① 몬트리올/.test(r.o.sum)&&/\n배당 전문가 시각: 피나클/.test(r.o.sum),'sum is built');
const no=(f,re)=>{const v=base();f(v);const q=run(v);assert(!q.ok&&re.test(q.err),re+' '+q.err);};
no(v=>{delete v.pf;delete v.od;v.sum='x';},/pf 와 od 가 없음/);no(v=>{delete v.od;},/둘 다/);no(v=>{v.pf.why.length=2;},/3~5줄/);no(v=>{v.od.why[0][1]='해외 확률 57%보다 배당이 낮습니다 조금.';},/뺄 말/);no(v=>{v.pf.why[1][0]='공격';},/겹침/);no(v=>{v.pf.why=v.pf.why.map(q=>[q[0],'숫자가 하나도 없는 그냥 문장입니다.']);},/실제 기록/);
console.log('r1420 ok');
