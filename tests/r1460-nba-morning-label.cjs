// R1460 (형님 12/31 "NBA농구 추천픽을 너무 일찍 주는거 아님?", "8시에", "여기말고 사이트로"): NBA pick label, early look vs 08:00 absence check
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const i=s.indexOf('const R1460={'),j=s.indexOf('function r1228Box(m)',i);const code=s.slice(i,j);
let NOW=0,PV=null;const g=new Function('r1187Perf','Date0',code.replace(/Date\.now\(\)/g,'Date0()')+';return {R1460,r1460Tag};');const G=g(()=>PV,()=>NOW);
const m={league:'NBA',date:'2026-12-31',time:'11:00',home:'A',away:'B'};const T=x=>Date.parse('2026-12-31T'+x+':00+09:00');
NOW=T('01:30');PV={lu:{at:'21:42'},at:'2026-12-30T12:42:00Z'};assert.match(G.r1460Tag(m),/미리 본 픽 · 8시에 확정/);
NOW=T('08:30');assert.match(G.r1460Tag(m),/결장 확인 전/,'no morning check after 8 is not confirmed');
PV={lu:{at:'07:40'},at:'2026-12-30T22:40:00Z'};assert.match(G.r1460Tag(m),/07:40 결장 확인/);
NOW=T('07:50');assert.match(G.r1460Tag(m),/07:40 결장 확인/);
PV={lu:{at:'21:42'},at:'2026-12-30T22:40:00Z'};assert.match(G.r1460Tag(m),/미리 본 픽/,'old lu time kept on a rewritten entry is not a morning check');
{const d={...m,date:'2027-01-02',time:'07:00'},D=x=>Date.parse('2027-01-02T'+x+':00+09:00');NOW=D('01:00');PV={lu:{at:'21:42'},at:'2027-01-01T12:42:00Z'};assert.match(G.r1460Tag(d),/미리 본 픽 · 경기 전에 결장 확인/);assert.doesNotMatch(G.r1460Tag(d),/8시/);NOW=D('06:40');PV={lu:{at:'06:27'},at:'2027-01-01T21:27:00Z'};assert.match(G.r1460Tag(d),/06:27 결장 확인/);PV={lu:{at:'21:42'},at:'2027-01-01T21:27:00Z'};assert.match(G.r1460Tag(d),/미리 본 픽/,'evening lu kept on a dawn rewrite');const e={...m,date:'2027-01-03',time:'00:30'};NOW=Date.parse('2027-01-03T00:10:00+09:00');PV={lu:{at:'23:47'},at:'2027-01-02T14:47:00Z'};assert.match(G.r1460Tag(e),/23:47 결장 확인/,'23:47 check the night before');PV={lu:{at:'21:00'},at:'2027-01-02T12:00:00Z'};assert.match(G.r1460Tag(e),/경기 전에 결장 확인/,'3h+ before is not confirmed');}NOW=T('11:05');assert.equal(G.r1460Tag(m),'','started');
NOW=T('07:00');assert.equal(G.r1460Tag({...m,league:'KBL'}),'');assert.equal(G.r1460Tag({...m,date:'2026-12-30'}),'');
G.R1460.on=false;assert.equal(G.r1460Tag(m),'');
assert.ok(s.includes("h=h0?r1460Tag(m)+h0:h0")&&s.includes("+(typeof r1460Tag==='function'?r1460Tag(m):'')/* R769"));console.log('r1460 ok');
