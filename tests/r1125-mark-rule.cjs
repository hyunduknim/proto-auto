// R1125: outside NBA a mark needs an overseas chance; soccer 일반승 62%+, other markets 60%+; NBA keeps its own rule
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const m=s.match(/const R1125=\{[^\n]*?\};function r1125Ok\(c\)\{[^\n]*?\n/);assert(m,'R1125 block');
const {R1125,r1125Ok}=new Function(m[0]+';return {R1125,r1125Ok};')();
const c=(league,sport,fam,p,pin)=>({x:{league,sport,marketFamily:fam},p,pin});
assert(r1125Ok(c('NBA','농구','MONEYLINE',.55,null)));
assert(!r1125Ok(c('EPL','축구','TOTAL',.70,null)),'Betman-only out');
assert(!r1125Ok(c('EPL','축구','MONEYLINE',.61,.61)));assert(r1125Ok(c('EPL','축구','MONEYLINE',.62,.62)));
assert(!r1125Ok(c('EPL','축구','TOTAL',.59,.59)));assert(r1125Ok(c('EPL','축구','TOTAL',.60,.60)));
assert(r1125Ok(c('KBL','농구','MONEYLINE',.60,.60)));assert(!r1125Ok(c('KOVO남','배구','HANDICAP',.65,null)));
assert(s.includes("if(R1125.on&&now>=Date.parse(R1125.from)&&best&&!best.force&&!cut825&&best.x.league!=='NBA'&&!r1125Ok(best))"));
console.log('r1125 ok');
// R1125b: one-time release of old locked picks that fail the new rule
assert(s.includes("try{if(R1125.rel&&R1125.on&&!state.r1125Rel&&Date.now()>=Date.parse(R1125.from)){"));
assert(s.includes("if(!Number.isFinite(pz)||r1125Ok({x:mk,p:pz,pin:mk.r771.pin}))continue;delete S[k];"));
assert(!r1125Ok({x:{league:'세리에A',sport:'축구',marketFamily:'MONEYLINE'},p:.587,pin:null}));
console.log('r1125b ok');
