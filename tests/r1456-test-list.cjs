// R1456: 🧪 시험 중 성적 lists the hit and missed games behind each total (owner 12/30 18:15) — display only
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const J=x=>JSON.parse(vm.runInContext('JSON.stringify('+x+')??"null"',c));
const q=(date,time,st,o,x={})=>({gmTs:'1',date,time,sport:'농구',league:'NBA',home:'보스턴 셀틱스',away:'클리블랜드 캐벌리어스',n:{leg:{marketFamily:'HANDICAP',line:-9.5,pick:'승',odds:o},st,score:st?'134:120':undefined},...x});
c.S={r1382:{L:{},W:{}},r1117:{L:{old:q('2026-12-28','10:00','hit',1.7),a:q('2026-12-29','10:00','hit',1.77),b:q('2026-12-30','09:00','miss',1.8,{cv:[0,.55]}),d:q('2026-12-30','10:00','void',1.8),e:q('2026-12-30','12:00',undefined,1.8),f:{date:'2026-12-30',time:'11:00',nw:'wait'}}}};
const before=JSON.stringify(c.S),P=J('r1382Pub(S)');assert.equal(JSON.stringify(c.S),before,'nothing in the record changes');
assert.deepEqual(P.now,[2,1,1.77]);assert.deepEqual(P.vp,[1,0,0]);assert.equal(P.fl.length,4,'old and pickless games out');
const D=P.fl.filter(x=>x.st==='hit'||x.st==='miss');assert.equal(D.length,P.now[0],'list = total');assert.equal(D.filter(x=>x.st==='hit').length,P.now[1]);assert.deepEqual(P.fl.filter(x=>x.g).map(x=>x.st),['miss'],'배당 좋은 픽 marked');
// the page side
const page=src.slice(src.indexOf('/* R1456 client'));const fn=(n,s=page)=>{const i=s.indexOf('function '+n+'(');assert.ok(i>=0,n);let d=0;for(let k=s.indexOf('{',s.indexOf(')',i));;k++){if(s[k]==='{')d++;else if(s[k]==='}'&&!--d)return s.slice(i,k+1);}};
const w=vm.createContext({console,Date,JSON,Math});vm.runInContext("var R1456={on:true},r1456K='b',r1456F='',state=null;function r1383On(){return true}function r983Esc(x){return String(x)}function r560N(x){return x}function r1131Md(d){return d}function r1131Lb(x){return x.pk+' '+x.ln}function r1400P(l,p,h,a){const n=p==='승'?l:-l;return (p==='승'?h:a)+' '+(n>0?'+'+n+' 플핸':n+' 마핸')}"+['r1456Pk','r1456Rows','r1456Html'].map(n=>fn(n)).join('\n'),w);w.D={...P,list:[],up:[]};
let h=vm.runInContext('r1456Html(D)',w);assert.ok(h.includes('⭕ 적중')&&h.includes('❌ 낙첨')&&h.includes('보스턴 셀틱스 -9.5 마핸')&&h.includes('134:120')&&h.includes('⏳ 결과 기다리는 경기 1')&&h.includes('취소된 경기'),h);assert.ok(!/undefined|null|NaN/.test(h));
vm.runInContext("r1456F='miss'",w);h=vm.runInContext('r1456Html(D)',w);assert.ok(!h.includes('⭕ 적중')&&h.includes('❌ 낙첨'));
vm.runInContext("r1456F='';r1456K='a'",w);h=vm.runInContext('r1456Html(D)',w);assert.ok(h.includes('아직 끝난 경기가 없습니다'));
w.D.fl=[{d:'2026-12-29',t:'21:10',sp:'농구',h:'A',a:'B',fam:'TOTAL',ln:184.5,pk:'언더',o:1.75,st:'miss',sc:'188:0'}];vm.runInContext("r1456K='b'",w);h=vm.runInContext('r1456Html(D)',w);assert.ok(h.includes('합계 188')&&!h.includes('188:0'),'a total-only basketball result is not shown as a score');
// a tap on another column of the closed box opens it
vm.runInContext('var r1406Render=()=>{seen=box.open},seen=null,r1456K="b",state={},box={open:false};'+fn('r1456Go'),w);let stop=0;w.ev={target:{closest:()=>w.box},preventDefault:()=>stop++};vm.runInContext("r1456Go(ev,'a')",w);assert.ok(w.seen===true&&stop===1&&w.r1456K==='a');
console.log('r1456 ok');
vm.runInContext("r1456K='b';r1456F='miss';r1456Go(ev,'b')",w);assert.equal(vm.runInContext('r1456F',w),'miss');vm.runInContext("r1456Go(ev,'c')",w);assert.equal(vm.runInContext('r1456F+r1456K',w),'c');
console.log('r1456 filter reset ok');
