// R1259 (owner 12/22 07:55): 농구 추천픽에서 빠진 픽과 이유
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
const k=new Date(Date.now()+9*3600e3+4*3600e3).toISOString(),date=k.slice(0,10),time=k.slice(11,16);
const m={gmTs:'260151',no:501,date,time,sport:'농구',league:'NBA',home:'홈팀',away:'원정팀',marketFamily:'HANDICAP',line:6.5,choices:[{label:'승',odds:1.78},{label:'패',odds:1.74}],r507Overseas:{probs:{'승':.44,'패':.56}}};
c.st={gmTs:'260151',markets:[m],r1205:{L:{}}};const step=()=>run('r1259Step(st,Date.now())'),pub=()=>run('r1259Pub(st,Date.now())');
step();assert.equal(pub().length,0);m.line=8.5;m.r507Overseas.probs={'승':.497,'패':.503};step();let P=pub();assert.equal(P.length,1);assert.equal(P[0].w.code,'line');assert.equal(P[0].w.ln2,8.5);assert.equal(P[0].w.p2,.503);assert.equal(P[0].old.line,6.5);
m.line=6.5;m.r507Overseas.probs={'승':.44,'패':.56};step();assert.equal(pub().length,0,'back in the list');m.r507Overseas.probs={'승':.48,'패':.52};step();assert.equal(pub()[0].w.code,'p');
const i=src.indexOf('/* R1259 client'),j=src.indexOf('function r1205Html(st){',i),b=src.slice(i,j);assert.ok(i>0&&!b.includes('\\')&&!b.includes('`'));
const f=new Function('r1205Pk',b+';return r1259Html;')(x=>['핸디',x.away+' '+(-x.line)]);const h=f({drop:P},x=>x);assert.ok(h.includes('-6.5 → -8.5로 바뀌어 빠짐')&&h.includes('56% → 50.3% (기준 56%)'),h);console.log('r1259 ok');
