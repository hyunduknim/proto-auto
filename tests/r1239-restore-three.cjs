// R1239 (형님 12/21 17:08 "1번 2번"): soccer 일반승, weak leagues and 언더 3.5+/플핸 +2 keep their old bars under R1237; the home counter counts every marked pick
const fs=require('fs'),path=require('path'),assert=require('assert'),os=require('os');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
assert(src.includes('const R1239={on:true};function r1239K(c)'),'server switch');
for(const fn of ['r1125Ok','r991Ok','r1005Bad','r1025Ok']){const i=src.indexOf('function '+fn+'(');const b=src.slice(i,src.indexOf('\n',i));assert(!/R1237\.on\?/.test(b.replace(/R1237\.on&&!r1239K\(c\)\?/g,'')),fn+' uses r1239K');}
assert(src.includes("cells=[['마킹',(r563On?r581All:r554Rows).filter(r1239Mk).length,'']"),'counter counts every mark');
const tmp=path.join(os.tmpdir(),'r1239w.mjs');fs.writeFileSync(tmp,src+'\nexport {r1125Ok,r987Ok,R1239};');
import(tmp).then(M=>{const mk=(lg,f,pk,line,p)=>({x:{sport:'축구',league:lg,marketFamily:f,line,date:'2026-12-22',gmTs:'260151'},pick:pk,p,pin:p,odds:1.6});const ok=c=>M.r1125Ok(c)&&M.r987Ok(c);
assert(!ok(mk('세리에A','MONEYLINE','승',null,.59)),'soccer ML 59% out');assert(ok(mk('세리에A','MONEYLINE','승',null,.63)),'soccer ML 63% in');
assert(ok(mk('세리에A','TOTAL','언더',2.5,.58)),'언더 2.5 58% stays in (57%)');assert(!ok(mk('세리에A','TOTAL','언더',3.5,.58)),'언더 3.5 58% out');
assert(!ok(mk('세리에A','HANDICAP','승',2,.60)),'플핸 +2 60% out');assert(ok(mk('세리에A','HANDICAP','승',1,.60)),'플핸 +1 60% in');assert(!ok(mk('라리가','TOTAL','오버',2.5,.59)),'weak league 59% out');
M.R1239.on=false;assert(ok(mk('세리에A','MONEYLINE','승',null,.59)),'switch off = R1237');console.log('r1239 ok');}).catch(e=>{console.error(e);process.exit(1);});
