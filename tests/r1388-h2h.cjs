// R1388: 📈 배당흐름 menu out, 💡 경기 팁 in its place, 🆚 맞대결 기록. node tests/r1388-h2h.cjs [state.json teams.json] prints the screen as text when saved files are given.
const fs=require('fs'),os=require('os'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
const [,,SF,TF]=process.argv,S0=SF?JSON.parse(fs.readFileSync(SF,'utf8')):null;
const NOW=S0?Date.now():Date.parse('2026-12-29T01:00:00Z');
const rows=TF?JSON.parse(fs.readFileSync(TF,'utf8')).g:[
['2026-12-20','19:00','KBL','KBL','창원LG','안양정관장',88,79,0,[-1.5,0],[160.5,2]],
['2026-12-01','19:00','KBL','KBL','안양정관장','창원LG',80,81,2,[-2.5,2],[165.5,0]],
['2026-11-20','19:00','KBL','KBL','안양정관장','창원LG',90,70,0,[3.5,0],[160,1]],
['2026-11-10','19:00','KBL','KBL','안양정관장','창원LG',null,null,0,null,null],
['2025-11-10','19:00','KBL','KBL','안양정관장','창원LG',70,90,2,[-1.5,2],[150.5,2]],// older than a year
['2026-10-10','19:00','기타 농구','EASL','안양정관장','창원LG',70,90,2,[-1.5,2],[150.5,2]],// another competition group
['2026-12-02','04:00','축구','EPL','맨체스터 시티','에버턴',1,1,1,[-1,2],[2.5,0]],
['2026-12-03','04:00','축구','EPL','맨체스터 유나이티드','에버턴',3,0,0,[-1,0],[2.5,2]]];
// server part
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,AbortSignal,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);
const api=q=>{c.R=rows;c.Q=q;c.NW=NOW;return JSON.parse(vm.runInContext('JSON.stringify(r1388Pub(r1386Build(R),Q,NW))',c));};
if(!TF){const j=api([['KBL','안양정관장 레드부스터스','창원LG 세이커스'],['축구','에버턴','맨체스터 시티'],['NBA','보스턴 셀틱스','덴버 너게츠'],null,['KBL','','']]);
assert.equal(j.P[0].length,4);assert.deepEqual(j.P[0][0],['2026-12-20','KBL',88,79,0,[-1.5,0],[160.5,2],1]);assert.equal(j.P[0][1][7],0);assert.ok(j.P[0].every(x=>x[0]>='2025-12-29'));
assert.deepEqual(j.P[1],[['2026-12-02','EPL',1,1,1,[-1,2],[2.5,0],1]]);// 맨체스터 유나이티드 is not 맨체스터 시티
assert.deepEqual(j.P.slice(2),[[],[],[]]);assert.deepEqual(api(undefined).P,[]);}
// the page
(async()=>{const f=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'w-')),'w.mjs');fs.writeFileSync(f,src);const W=(await import(f)).default,h=await (await W.fetch(new Request('https://x.test/'),{},{waitUntil(){}})).text();
assert.ok(/id="tabFlow"[^>]*display:none/.test(h));assert.ok(h.indexOf('🔎 분석</div>')<h.indexOf('id="tabAna"')&&h.indexOf('id="tabAna"')<h.indexOf('id="tabSteam"')&&h.indexOf('id="tabSteam"')<h.indexOf('id="tabH2h"')&&h.indexOf('id="tabH2h"')<h.indexOf('id="tabTeam"'));assert.equal(h.split('id="tabSteam"').length,2);
const els={},mk=id=>els[id]||(els[id]=new Proxy({id,innerHTML:'',textContent:'',style:{},dataset:{},classList:{toggle(){},add(){},remove(){},contains(){return false}}},{get:(o,k)=>k in o?o[k]:k==='querySelectorAll'?()=>[]:k==='querySelector'?()=>null:typeof k==='string'&&/^(add|remove|set|append|insert|scroll|focus|closest|get)/.test(k)?()=>null:undefined,set:(o,k,z)=>{o[k]=z;return true;}}));
const doc={getElementById:mk,querySelectorAll:()=>[],querySelector:()=>null,createElement:()=>mk('x'+Math.random()),addEventListener(){},documentElement:mk('html'),body:mk('body'),head:mk('head'),hidden:false,cookie:''};let body=null;
const w={document:doc,localStorage:{getItem:()=>null,setItem(){},removeItem(){}},sessionStorage:{getItem:()=>null,setItem(){}},navigator:{userAgent:'x',onLine:true},location:{href:'https://x.test/',search:'',hash:'',pathname:'/'},history:{replaceState(){}},fetch:(u,o)=>u==='/api/r1388'?(body=JSON.parse(o.body),Promise.resolve({json:async()=>w.EMPTY?{n:0,P:body.g.map(()=>[])}:api(body.g)})):new Promise(()=>{}),setTimeout:()=>0,setInterval:()=>0,clearTimeout(){},clearInterval(){},requestAnimationFrame:()=>0,addEventListener(){},matchMedia:()=>({matches:false,addEventListener(){}}),console,URL,URLSearchParams,TextEncoder,TextDecoder,AbortController,Intl,performance,crypto:globalThis.crypto,IntersectionObserver:class{observe(){}disconnect(){}},MutationObserver:class{observe(){}disconnect(){}},ResizeObserver:class{observe(){}disconnect(){}},structuredClone,innerWidth:390,innerHeight:800,scrollTo(){},scrollY:0,CustomEvent:class{},Event:class{},EventSource:class{addEventListener(){}},alert(){}};w.window=w;w.self=w;w.globalThis=w;const p=vm.createContext(w);
for(const s of h.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))vm.runInContext(s[1],p);const pr=x=>vm.runInContext(x,p),txt=()=>String(els.r1388Panel.innerHTML).replace(/<(div|details|summary|em|button|span)[^>]*>/g,'\n').replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/ +/g,' ').replace(/\n\s*\n+/g,'\n');
const g=(time,sport,league,home,away)=>({gmTs:'260154',no:1,date:'2026-12-29',time,sport,league,home,away,choices:[],marketRows:[]});
w.S=S0||{gmTs:'260154',r1049:{},markingGames:[g('09:00','농구','NBA','보스턴 셀틱스','덴버 너게츠'),g('19:00','농구','KBL','안양정관장 레드부스터스','창원LG 세이커스'),g('20:00','축구','EPL','에버턴','맨체스터 시티'),g('21:00','축구','EFL챔','렉섬','블랙번 로버스')]};w.DN=NOW;if(!S0)pr('Date.now=()=>DN');pr('state=S');
const wait=async()=>{for(let i=0;i<8;i++)await new Promise(r=>setImmediate(r));};
pr('R1432C.on=false');/* the old screen, kept for going back */w.EMPTY=true;pr('setView("h2h")');await wait();assert.match(txt(),/아직 모으는 중/);w.EMPTY=false;pr('r1388D=null;r1388Render()');await wait();const A=txt();
if(S0){console.log(A);process.exit(0);}
assert.deepEqual(body.g.map(x=>x[0]),['KBL','축구','축구']);// a started game is left out
assert.match(A,/남은 3경기 중 2경기에 기록 있음/);assert.match(A,/4번 만남/);
const one=A.replace(/\s+/g,' ');
assert.match(one,/승패 안양정관장[^승]* 2승 창원 엘지[^승]* 2승/);assert.match(one,/핸디 안양정관장[^번]* 1번 창원 엘지[^번]* 2번/);assert.match(one,/언더·오버 같음 1 언더 1번 오버 1번/);
assert.match(one,/핸디 창원 엘지[^·]*-1.5 마핸 적중 · 오버 \(기준 160.5\)/);assert.match(one,/핸디 창원 엘지[^·]*\+2.5 플핸 적중 · 언더/);assert.match(one,/핸디 안양정관장[^·]*\+3.5 플핸 적중 · 기준과 같음/);
assert.match(one,/두 팀이 최근 1년 동안 만난 결과/);assert.match(one,/그 전 1경기 더 보기/);assert.match(one,/승패 무승부 1 에버턴 0승 맨체스터 시티 0승/);assert.match(one,/만난 기록이 없는 경기 1개 .*렉섬 vs 블랙번/);assert.ok(!/패스|쉬어/.test(one));
// no way left into the old menu
for(const v of ['flow','pat']){pr('setView("'+v+'")');assert.equal(pr('activeView'),'ana');/* R1464: 💡 is off the menu, its doors open 경기분석 */}
w.M={home:'가',away:'나',marketRows:[]};assert.equal(pr('r1207Flow(M,null)'),'');assert.equal(pr('r523DomesticWrap(M,{})'),'');
console.log('r1388 ok');process.exit(0);})().catch(e=>{console.error(e);process.exit(1);});
