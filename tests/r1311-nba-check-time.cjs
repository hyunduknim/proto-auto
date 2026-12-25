// R1311 (형님 12/25 15:20 "진행 사이트에도"): NBA 새벽 경기 결장 확인 시간 표시
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const i=s.indexOf('const R1311='),j=s.indexOf('function r1220Lu(m)',i),b=s.slice(i,j);assert.ok(i>0&&!b.includes('`')&&!b.includes('\\'));
let now=Date.parse('2026-12-25T20:00:00+09:00');const D=class extends Date{constructor(...a){a.length?super(...a):super(now)}static now(){return now}};
const F=new Function('liveGameStartMs','r1187Perf','r983Esc','Date',b+';return {r1311At,r1311Html};')(m=>Date.parse(m.t+'+09:00'),m=>m.v,x=>x,D);
const g=(t,v)=>({league:'NBA',t,v});const at=t=>(F.r1311At(g(t))||{}).hm;
assert.deepEqual(['2026-12-26T02:00:00','2026-12-27T03:00:00','2026-12-26T04:30:00','2026-12-27T05:30:00','2026-12-26T07:00:00','2026-12-26T10:00:00','2026-12-26T12:30:00'].map(at),['01:12','02:27','03:27','04:27','06:27','09:12','11:47']);
const m=g('2026-12-26T04:30:00');assert.ok(F.r1311Html(m).includes('예정 03:27'));now=Date.parse('2026-12-26T04:00:00+09:00');assert.ok(F.r1311Html(m).includes('아직 안 올라왔습니다'));
assert.ok(F.r1311Html(g('2026-12-26T04:30:00',{lu:{at:'03:31'}})).includes('확인 03:31'));now=Date.parse('2026-12-26T04:31:00+09:00');assert.equal(F.r1311Html(m),'');assert.equal(F.r1311At({league:'KBL',t:'2026-12-26T14:00:00'}),null);console.log('r1311 ok');
