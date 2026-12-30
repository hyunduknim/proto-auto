// R1314 (형님 12/26 05:35 "조합 다시 살려야겠다 …"): 새 자동 조합 — 최종 픽만, 2폴더·3폴더, 25분 전 확정, 예전 조합 삭제
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
run('R1355.on=false;R1458.on=false');/* the first method; R1355 has its own test */
run(`D=new Date(Date.now()+9*3600e3+86400e3).toISOString().slice(0,10);TT=h=>Date.parse(D+'T00:00:00+09:00')+h*3600e3;
mk=(no,h,lg,sp,p,o,mrk)=>({gmTs:'260153',sourceRound:153,no,date:D,time:h,sport:sp,league:lg,home:'H'+no,away:'A'+no,marketFamily:'MONEYLINE',line:null,choices:[{label:'승',odds:o},{label:'패',odds:2.4}],marked:!!mrk,representativeSelected:!!mrk,finalPick:mrk?'승':null,finalOdds:mrk?o:null,r554:mrk?{ps:p}:null});
ST=createState();ST.round=153;ST.gmTs='260153';ST.markets=[mk(1,'14:00','KBL','농구',.68,1.5,1),mk(2,'14:00','KOVO남','배구',.65,1.5,1),mk(3,'16:00','WKBL','농구',.62,1.55,1),mk(4,'16:30','KBL','농구',.61,1.3,1),mk(5,'16:00','NBA','농구',.7,1.6,1)];ST.r1049Perf={['260153|H5|A5']:{d:D,pk:{f:'MONEYLINE',l:'패',ln:null,p:.66},lu:{at:'13:00'}}};
ST.r732Combos={list:[{id:'old',type:'all2',legs:[],status:'hit',counted:true}],tally:{hit:9,miss:9,void:0},slots:{},r995:1,r995b:1,r746:true,r963:2,r965:1};B=r732Step(ST,TT(12));`);
assert.equal(run('B.r1314Err'),undefined);assert.equal(run("B.list.some(x=>x.id==='old')"),false,'예전 조합 삭제');assert.equal(run('B.tally.hit'),0);
assert.equal(run('B.list.map(x=>x.legs.length).sort().join()'),'2,3');const L=()=>JSON.parse(run('JSON.stringify(B.list)'));
for(const x of L()){assert.ok(x.odds>=2);assert.equal(new Set(x.legs.map(l=>l.seedK)).size,x.legs.length);assert.ok(!x.legs.some(l=>l.no===4),'1.31 이하 제외');for(const l of x.legs)if(l.no===5)assert.equal(l.pick,'패','NBA는 ⭐ 픽');}
const two=L().find(x=>x.legs.length===2);assert.deepEqual(two.legs.map(l=>l.no).sort(),[1,5].sort(),'가장 잘 맞을 두 개');assert.ok(two.legs.find(l=>l.no===5).lu);assert.ok(!two.locked);
// a pick that falls away before the lock is swapped, and nothing changes after the lock
run(`ST.markets[0].r554.ps=.4;r732Step(ST,TT(13.2));`);assert.ok(!L().some(x=>x.legs.some(l=>l.no===1)),'결장 등으로 빠지면 바뀜');
const sig=()=>L().map(x=>x.id+x.legs.map(l=>l.no)).join();run(`r732Step(ST,TT(13.6));`);assert.ok(L().find(x=>x.legs.some(l=>l.no===2)).locked);const s0=L().find(x=>x.locked);run(`ST.markets[1].r554.ps=.3;r732Step(ST,TT(13.7));`);assert.deepEqual(L().find(x=>x.id===s0.id).legs.map(l=>l.no),s0.legs.map(l=>l.no),'확정 뒤 그대로');
// screen
const i=src.indexOf('function r1314Css(){'),j=src.indexOf('function r981Html(card){'),b=src.slice(i,j);const card=b.slice(b.indexOf('function r1314Card('),b.indexOf('function r1314Slip('));assert.ok(b.includes('o[i]=249;o[i+1]=249;o[i+2]=216')&&b.includes('B:[0,0,255,1]')&&b.includes("S('투표금액',won(bet),'원','B'")&&card.includes('투표금액')&&card.includes('예상 적중배당률'));for(const w of ['가상영수증','다운로드','손해','약한 조합','확정','폴더'])assert.ok(!card.includes(w),'R1315: '+w);assert.equal(card.split('다 맞을 확률').length,3,'R1458: only its own chance line and its alt text');assert.ok(src.includes("onclick=\"setView('perf')\"><!-- R1227 hid"));console.log('r1314 ok');
