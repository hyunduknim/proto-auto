// R1091: no overseas odds → 배당분석 falls back to Betman (margin removed), marked
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(s.includes('const R1091={on:true};'));assert.ok(s.includes("if(R1091.on&&c.f==null&&c.b!=null&&!x.hasPin&&!x.hasAvg){c.f=Number(c.b);c.fsrc='베트맨';c.v=null;}"));
const blk=s.slice(s.indexOf('const R1086='),s.indexOf('function r1086Why('));const f=new Function(blk.replace('const R1086=','var R1086=').replace('const R1091=','var R1091=')+';return r1086Pick;')();
const P=f([{lab:'A',o:1.32,f:.71,v:null},{lab:'B',o:5.7,f:.12,v:null}]);assert.equal(P.rec.lab,'A');assert.equal(P.worst,null);
assert.ok(s.includes("'💹 반반 · 추천 없음'"));console.log('r1091 ok');
