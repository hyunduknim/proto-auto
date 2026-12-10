// R1098: 배당 전문가 결론 checklist + verdict
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(s.includes('const R1098={on:true};'));assert.ok(s.includes("site={fam:{},odds:{},sp:{},grade:{},ou:{},cx:{}}"));
const blk=s.slice(s.indexOf('function r1098Perf('),s.indexOf('function r1093Note(m,M,P){'));assert.ok(!blk.includes('`')&&!blk.includes('${'));
const f=new Function('r560N','state',blk+';return {r1098Sig,r1098Verdict};')(x=>x,{r1049:{}});
const x={f:'HANDICAP',ln:'1',no:3,ch:[]};const c={l:'승',lab:'A +1 승',o:1.5,f:.64,pp:.64,ap:.6,v:-.04,mv:-.05,x,fsrc:'피나클'};x.ch=[c];
const S=f.r1098Sig({sport:'축구',home:'A',away:'B',gmTs:'1'},c);assert.ok(S.filter(z=>z[0]>0).length>=4);assert.equal(f.r1098Verdict(c,S)[1],'g');
const c2={...c,f:.52,pp:.5,ap:.55,v:-.15,mv:.06};c2.x={...x,ch:[c2]};const S2=f.r1098Sig({sport:'농구',home:'A',away:'B',gmTs:'1'},c2);assert.equal(f.r1098Verdict(c2,S2)[1],'b');
console.log('r1098 ok');
// R1102 verdict balance
{const f2=new Function('r560N','state',fs.readFileSync('자동마킹.js','utf8').slice(s.indexOf('function r1098Perf('),s.indexOf('function r1093Note(m,M,P){'))+';return r1098Verdict;')(x=>x,{});
assert.equal(f2({f:.61,fsrc:'피나클'},[[1,'a'],[0,'b']])[1],'g');assert.equal(f2({f:.56,fsrc:'피나클'},[[1,'a'],[-1,'b']])[1],'m');assert.equal(f2({f:.51,fsrc:'피나클'},[[1,'a']])[1],'b');assert.equal(f2({f:.62,o:1.35,fsrc:'피나클'},[[1,'a']])[1],'b','price too cut');console.log('r1102 ok');}
