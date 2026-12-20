// R1125: outside NBA a mark needs an overseas chance; soccer 일반승 62%+, other markets 60%+; NBA keeps its own rule
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const m=s.match(/const R1125=\{[^\n]*?\};[^\n]*?function r1125Ok\(c\)\{[^\n]*?\n/);assert(m,'R1125 block');
const {R1125,r1125Ok}=new Function(m[0]+';return {R1125,r1125Ok};')();
const c=(league,sport,fam,p,pin,date='2026-12-10')=>({x:{league,sport,marketFamily:fam,date},p,pin});
assert(r1125Ok(c('NBA','농구','MONEYLINE',.55,null)));
assert(!r1125Ok(c('EPL','축구','TOTAL',.70,null)),'Betman-only out');
assert(!r1125Ok(c('EPL','축구','MONEYLINE',.61,.61)));assert(r1125Ok(c('EPL','축구','MONEYLINE',.62,.62)));
/* R1134b: soccer 언더 from 57%, 오버 stays 60% *//* R1231: 언더 60% */assert(!r1125Ok({...c('EPL','축구','TOTAL',.59,.59),pick:'언더'}));assert(r1125Ok({...c('EPL','축구','TOTAL',.60,.60),pick:'언더'}));assert(!r1125Ok({...c('EPL','축구','TOTAL',.59,.59),pick:'오버'}));assert(r1125Ok({...c('EPL','축구','TOTAL',.60,.60),pick:'오버'}));assert(!r1125Ok(c('EPL','축구','HANDICAP',.59,.59)),'other markets still 60%');
assert(r1125Ok(c('KBL','농구','MONEYLINE',.60,.60)));assert(r1125Ok(c('KOVO남','배구','HANDICAP',.65,null)),'R1125g volleyball back');
assert(s.includes("if(R1125.on&&now>=Date.parse(R1125.from)&&best&&!best.force&&!cut825&&best.x.league!=='NBA'&&!r1125Ok(best))"));
console.log('r1125 ok');
// R1125b: one-time release of old locked picks that fail the new rule
assert(s.includes("try{if(R1125.rel&&R1125.on&&!state.r1125Rel&&Date.now()>=Date.parse(R1125.from)){"));
assert(s.includes("if(!Number.isFinite(pz)||r1125Ok({x:mk,p:pz,pin:mk.r771.pin}))continue;delete S[k];"));
assert(!r1125Ok({x:{league:'세리에A',sport:'축구',marketFamily:'MONEYLINE'},p:.587,pin:null}));
console.log('r1125b ok');
// R1125f: weekend (Sat/Sun) foreign soccer — 58% with an overseas price, 60% Betman-only; K-league and weekdays unchanged
assert(!r1125Ok(c('EPL','축구','HANDICAP',.58,.58,'2026-12-12')),'R1231 weekend 핸디 60%');assert(r1125Ok(c('EPL','축구','HANDICAP',.60,.60,'2026-12-12')));/* R1145: weekend 일반승 62%, 오버 60% */assert(!r1125Ok(c('EPL','축구','MONEYLINE',.61,.61,'2026-12-12')));assert(r1125Ok(c('EPL','축구','MONEYLINE',.62,.62,'2026-12-12')));assert(!r1125Ok(c('EPL','축구','MONEYLINE',.61,null,'2026-12-13')),'weekend Betman-only 일반승 62% too');assert(!r1125Ok(c('EPL','축구','MONEYLINE',.57,.57,'2026-12-13')));
assert(r1125Ok(c('EPL','축구','TOTAL',.60,null,'2026-12-13')));assert(!r1125Ok(c('EPL','축구','TOTAL',.59,null,'2026-12-13')));
assert(!r1125Ok(c('EPL','축구','MONEYLINE',.58,.58,'2026-12-11')));assert(!r1125Ok(c('K리그1','축구','TOTAL',.65,null,'2026-12-13')));
assert(r1125Ok(c('KBL','농구','TOTAL',.65,null,'2026-12-13')),'R1125g KBL back');
console.log('r1125f ok');
// R1125g: Korean volleyball (men, women) and KBL come back at 60%+ without an overseas price; WKBL and J2 stay out
assert(r1125Ok(c('KOVO남','배구','HANDICAP',.603,null)));assert(!r1125Ok(c('KOVO여','배구','HANDICAP',.59,null)));
assert(r1125Ok(c('KBL','농구','TOTAL',.61,null)));assert(!r1125Ok(c('WKBL','농구','MONEYLINE',.70,null)));
assert(!r1125Ok(c('J2리그','축구','MONEYLINE',.70,null)));console.log('r1125g ok');
