// R1145 (owner 12/14 "1번"): weekend foreign soccer 일반승 needs 62% and 오버 60% (like weekdays); 언더 57% and 핸디 weekend bars unchanged
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const m=s.match(/const R1125=\{[^\n]*?\};[^\n]*?function r1125Ok\(c\)\{[^\n]*?\n/);assert(m,'R1125 block');
const {R1145,r1125Ok}=new Function(m[0]+';return {R1145,r1125Ok};')();assert(R1145.on);
const c=(lg,fam,p,pin,pick,date='2026-12-13')=>({x:{league:lg,sport:'축구',marketFamily:fam,date},p,pin,pick});
assert(!r1125Ok(c('EPL','MONEYLINE',.61,.61,'승')));assert(r1125Ok(c('EPL','MONEYLINE',.62,.62,'승')));
assert(!r1125Ok(c('A리그','TOTAL',.59,.59,'오버')));assert(r1125Ok(c('A리그','TOTAL',.60,.60,'오버')));/* R1263: J·K리그 62% */assert(!r1125Ok(c('J1리그','TOTAL',.61,.61,'오버')));assert(r1125Ok(c('J1리그','TOTAL',.62,.62,'오버')));
/* R1231: weekend 언더·핸디 60% */assert(!r1125Ok(c('EPL','TOTAL',.57,.57,'언더')));assert(r1125Ok(c('EPL','TOTAL',.60,.60,'언더')));assert(!r1125Ok(c('EPL','HANDICAP',.58,.58,'승')));assert(r1125Ok(c('EPL','HANDICAP',.60,.60,'승')));
assert(!r1125Ok(c('EPL','MONEYLINE',.61,null,'승')));assert(!r1125Ok(c('K리그1','MONEYLINE',.70,null,'승')));
assert(s.includes("if(u.searchParams.has('r1145')){"));
console.log('r1145 ok');
