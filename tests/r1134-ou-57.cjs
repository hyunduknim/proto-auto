// R1134 (owner 12/13 "언오버 57이상이면 입력"): soccer 언더·오버 marked from 57% — R1125 bar, weekend bar, base cut, 언더 3.5 rule and the
// pre-kick-off 58% cut all step down to 57% for soccer totals only; overseas chance still needed, R696 오버 2.5 block and R702 언더 1.5 block stay
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const m=s.match(/const R1125=\{[^\n]*?\};[^\n]*?function r1125Ok\(c\)\{[^\n]*?\n/);assert(m,'R1125 block');
const {R1134,r1134Ou,r1125Ok}=new Function('const r1239K=()=>false;'+m[0]+';return {R1134,r1134Ou,r1125Ok};')();
assert.strictEqual(R1134.ou,.60);/* R1231 12/21: 57% → 60% */
const c=(league,sport,fam,p,pin,date='2026-12-14',pick='언더')=>({x:{league,sport,marketFamily:fam,date},p,pin,pick});
// weekday: overseas needed, 57%
assert(r1125Ok(c('EFL챔','축구','TOTAL',.60,.60)));assert(!r1125Ok(c('EFL챔','축구','TOTAL',.59,.59)));
assert(!r1125Ok(c('EFL챔','축구','TOTAL',.70,null)),'Betman-only weekday still out');
// weekend: 57% with overseas, Betman-only stays 60%
assert(r1125Ok(c('세리에A','축구','TOTAL',.60,.60,'2026-12-13')));assert(!r1125Ok(c('세리에A','축구','TOTAL',.58,.58,'2026-12-13')));assert(!r1125Ok(c('세리에A','축구','TOTAL',.59,null,'2026-12-13')));assert(r1125Ok(c('세리에A','축구','TOTAL',.60,null,'2026-12-13')));
// other markets and sports unchanged
assert(!r1125Ok(c('EFL챔','축구','MONEYLINE',.61,.61)));assert(!r1125Ok(c('EFL챔','축구','HANDICAP',.59,.59)));
assert(!r1134Ou({sport:'농구',marketFamily:'TOTAL'},'언더'));assert(r1134Ou({sport:'축구',marketFamily:'TOTAL'},'언더'));assert(!r1134Ou({sport:'축구',marketFamily:'TOTAL'},'오버'));
// base cut, 언더 3.5 rule, analysis veto, pre-kick-off cut use R1134
/* R1237: bars wrapped, R1237 left out here so the R1231 values are still checked */assert(s.includes("const t1134=c=>c&&c.x&&c.x.league!=='NBA'&&r1134Ou(c.x,c.pick)?(typeof R1237!=='undefined'&&R1237.on?Math.min(R1237.p,R1134.ou):R1134.ou):t825;"));
assert(s.includes("&&best.p<t1134(best)-1e-9){const o=all771.filter(c=>!c.veto&&c.p>=(best.x.league==='NBA'?t825:t1134(c))-1e-9&&"));
assert(s.includes("if(f==='TOTAL'&&String(c.pick)==='언더'&&L>=3.5&&c.p<(typeof R1237!=='undefined'&&R1237.on&&!r1239K(c)?Math.min(R1237.p,(R1134.on?R1134.ou:.64)):(R1134.on?R1134.ou:.64))-1e-9)return false;"));
assert(s.includes("const t893=/NBA/.test(String(m.league||''))?.55:r1134Ou(m,m.finalPick)?(typeof R1237!=='undefined'&&R1237.on?Math.min(R1237.p,R1134.ou):R1134.ou):(typeof R1237!=='undefined'&&R1237.on?Math.min(R1237.p,.58):.58);"));
// r991Ok / r1005Bad behaviour
const g=s.match(/function r1005Bad\(c\)\{[^\n]*?\n/)[0]+s.match(/function r991Ok\(c\)\{[^\n]*?\n/)[0];
const {r1005Bad,r991Ok}=new Function('const r1239K=()=>false;const R991_DOM=new Set(["K리그1"]),R991_WEAK=new Set(["UCL","에레디비"]);const R1134={on:true,ou:.60};'+g+';return {r1005Bad,r991Ok};')();
const u=(p,L,pick='언더',fam='TOTAL',lg='EFL챔')=>({x:{sport:'축구',league:lg,marketFamily:fam,line:L},pick,p});
assert(r991Ok(u(.60,3.5)));assert(!r991Ok(u(.59,3.5)));assert(!r1005Bad(u(.60,3.5)));assert(r1005Bad(u(.59,3.5)));
assert(!r991Ok(u(.62,2,'승','HANDICAP')),'플핸 +2 keeps 64%');assert(r1005Bad(u(.62,2,'승','HANDICAP')));
// blocks kept
assert(s.includes('const R696_OVER_BAD=/EPL|'));assert(s.includes('function r642LowUnder(m,pick,line){return m?.sport==="축구"&&m?.marketFamily==="TOTAL"&&String(pick)==="언더"&&Number(line)<2.5;}'));
console.log('r1134 ok');

// R1134b (owner 12/13 01:28 "언더만 57%"): 오버 back to old bars — weekday 60% with overseas, weekend 58% with overseas
assert(!r1125Ok(c('EFL챔','축구','TOTAL',.59,.59,'2026-12-14','오버')));assert(r1125Ok(c('EFL챔','축구','TOTAL',.60,.60,'2026-12-14','오버')));
assert(!r1125Ok(c('세리에A','축구','TOTAL',.59,.59,'2026-12-13','오버')),'R1145 weekend 오버 60%');assert(r1125Ok(c('세리에A','축구','TOTAL',.60,.60,'2026-12-13','오버')));assert(!r1125Ok(c('세리에A','축구','TOTAL',.57,.57,'2026-12-13','언더')),'R1231 weekend 언더 60%');
console.log('r1134b ok');
