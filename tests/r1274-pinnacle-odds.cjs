// R1274: 배당 리포트에 피나클 실제 배당
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const a=s.indexOf('const R1274={on:true};'),b=s.slice(a,s.indexOf('function r1254Rep(',a));assert.ok(a>0&&!b.includes('`')&&!b.includes('\\'));
const F=new Function('r1219G','r983Esc','r560N',b+';return {r1274Pin,r1274Td,r1274Nhl}')(m=>m.g,x=>x,x=>x);
const m={sport:'농구',r758Pin:{ml:{승:1.85,패:2.07},totAny:{line:218.5,언더:2.03,오버:1.86},hc:[{pt:-1.5,승:1.93,패:1.98}]}};
assert.deepEqual(F.r1274Pin(m,'MONEYLINE','승',null),{o:1.85,n:null});assert.ok(F.r1274Td(F.r1274Pin(m,'HANDICAP','패',-2.5),'패').includes('+1.5 </small>1.98'));assert.ok(F.r1274Td(F.r1274Pin(m,'TOTAL','언더',219.5),'언더').includes('기준 218.5'));
assert.equal(F.r1274Pin({...m,sport:'축구'},'HANDICAP','승',-1),null);assert.equal(F.r1274Td(null,'승'),'<td>-</td>');
const h=F.r1274Nhl({home:'가',away:'나',g:{h:[[1,1.5,2.7,-1.5,2.4,1.6,6,1.9,1.95],[2,1.45,2.96,-1.5,2.16,1.77,6,1.89,1.99]]}});assert.ok(h.includes('1.50 → ')&&h.includes('67%')&&h.includes('나 +1.5'));assert.equal(F.r1274Nhl({}),'');console.log('r1274 ok');
