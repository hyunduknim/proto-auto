// R1391: team record = this season only
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');const i=s.indexOf('function r1386Nm('),j=s.indexOf('async function r1386Get(');
const F=new Function(s.slice(i,j)+';return {r1386Build,r1391From,r1386Sum};')();
assert.equal(F.r1391From('NBA','NBA','2026-12-28'),'2026-09-01');assert.equal(F.r1391From('NBA','NBA','2027-02-01'),'2026-09-01');assert.equal(F.r1391From('축구','EPL','2026-12-28'),'2026-08-01');assert.equal(F.r1391From('축구','K리그1','2026-12-06'),'2026-01-01');assert.equal(F.r1391From('야구','MLB','2026-10-20'),'2026-01-01');
const g=(d,l,h,a,x,y,w)=>[d,'10:00',l==='EPL'?'축구':'NBA',l,h,a,x,y,w,null,null];
const v=F.r1386Build([g('2026-04-27','NBA','보스턴셀틱스','필라델피아76s',96,128,2),g('2026-12-26','NBA','보스턴 셀틱스','마이애미 히트',131,85,0)]);assert.equal(v.T.get('NBA|보스턴셀틱스').g.length,1);assert.equal(v.L.length,2);
{const w=F.r1386Build([g('2026-12-19','EPL','아스널','첼시',1,0,0),['2026-12-10','05:00','축구','UCL','아스널','인테르',0,1,2,null,null],['2026-10-10','05:00','축구','남축INTL','한국','일본',1,1,1,null,null]]);assert.equal(w.T.get('축구|아스널').g.length,1,'cup left out');assert.equal(w.T.get('축구|인테르').g.length,1);assert.equal(w.T.get('축구|한국').g.length,1);}
if(fs.existsSync('/tmp/teams.json')){const R=F.r1386Build(JSON.parse(fs.readFileSync('/tmp/teams.json')).g);for(const n of ['보스턴셀틱스','토론토랩터스','피닉스선즈','골든스테이트워리어스'])console.log(n,F.r1386Sum(R.T.get('NBA|'+n).g).slice(7));for(const n of ['아스널','멜버른빅토리','바르셀로나','미들즈브러'])console.log(n,F.r1386Sum(R.T.get('축구|'+n).g).slice(7));console.log(R.sn,R.n);}
console.log('r1391 ok');
