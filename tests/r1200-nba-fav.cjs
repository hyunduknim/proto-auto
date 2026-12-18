// R1200: NBA big-favourite 일반승패 (Betman odds under 1.45) is never auto-marked; a locked one is let go
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const m=s.match(/const R1200=\{[^\n]*?\};function r1200Fav\(c\)\{[^\n]*?\}\}/);assert(m,'R1200 block');
const {R1200,r1200Fav}=new Function(m[0]+';return {R1200,r1200Fav};')();
const c=(league,fam,odds)=>({x:{league,marketFamily:fam},odds});
assert(R1200.on&&R1200.max===1.45);
assert(r1200Fav(c('NBA','MONEYLINE',1.36)));assert(r1200Fav(c('NBA','MONEYLINE',1.44)));
assert(!r1200Fav(c('NBA','MONEYLINE',1.45)),'1.45 stays');assert(!r1200Fav(c('NBA','MONEYLINE',1.56)));
assert(!r1200Fav(c('NBA','HANDICAP',1.36)),'handicap unchanged');assert(!r1200Fav(c('NBA','TOTAL',1.40)));
assert(!r1200Fav(c('EPL','MONEYLINE',1.36)),'soccer unchanged');assert(!r1200Fav(c('KBL','MONEYLINE',1.30)),'KBL unchanged');
assert(!r1200Fav(c('NBA','MONEYLINE',null)));
assert(s.includes("if(best&&!best.force&&r1200Fav(best))cut825=true;\nconst nba796="),'marking passes the game');
assert(s.includes("return r1200Fav({x:{league:ms[0]?.league,marketFamily:String(z0.id).split('|')[1]},odds:f.finalOdds});"),'lock lets it go');
console.log('r1200 ok');
