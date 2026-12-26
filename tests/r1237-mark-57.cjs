// R1237 (형님 12/21 13:59 "일반승 핸디캡 언오버 전부 다 자동마킹 57이상이면 나오게 만들어줘"): every 자동마킹 bar above 57% for 일반승·핸디·언오버 is 57%; lower bars and the blocks stay
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
assert(s.includes('const R1237={on:true,p:.57};'),'R1237 on');
const fn=n=>{const m=s.match(new RegExp('function '+n+'\\(c\\)\\{[^\\n]*?\\n'));assert(m,n);return m[0];};
const blk=s.match(/const R1125=\{[^\n]*?\};[^\n]*?function r1125Ok\(c\)\{[^\n]*?\n/)[0];
const mk=on=>new Function(`const r1239K=()=>false;/* R1239 tested in r1239-restore-three */const R1237={on:${on},p:.57};${blk};const R991_DOM=new Set(["K리그1"]),R991_WEAK=new Set(["UCL","에레디비"]);const R1025_WEAK=new Set(['WKBL','UCL','EPL']);const R1082={from:260144,home:.67,away:.70,weak:new Set(['UCL'])};const R1099={on:true,mlMin:.72};const r1082Multi=()=>true;const R798_KR=new Set(['KBL','K리그1']);const R771={show:.57,rec:.62,best:.67};function r771Grade(p){const v=Math.round(p*100)/100;return v>=R771.best?'가장추천':v>=R771.rec?'추천':p>=R771.show-1e-9?'일반':null;}${fn('r1005Bad')}${fn('r991Ok')}${fn('r1025Ok').replace(/^function r1025Ok\(c\)\{try\{const x=c&&c.x;if\(!x\|\|Number\(x.gmTs\)<260141\)return true;/,'function r1025Ok(c){try{const x=c&&c.x;if(!x)return true;')}${fn('r987Ok')}${fn('r782Ok')};return {r1125Ok,r991Ok,r1005Bad,r1025Ok,r987Ok,r782Ok};`)();
const N=mk(true),O=mk(false);
const c=(league,sport,fam,p,pin,o={})=>({x:{league,sport,marketFamily:fam,date:'2026-12-22',gmTs:260151,line:o.line??null},p,pin,pick:o.pick||'승',kind:o.kind,odds:o.odds||1.6});
// R1125: soccer 일반승 62% → 57%, others 60% → 57%, overseas price still needed on weekdays
assert(N.r1125Ok(c('EPL','축구','MONEYLINE',.57,.57)));assert(!N.r1125Ok(c('EPL','축구','MONEYLINE',.569,.569)));assert(!O.r1125Ok(c('EPL','축구','MONEYLINE',.61,.61)));
assert(N.r1125Ok(c('EPL','축구','HANDICAP',.57,.57)));assert(N.r1125Ok(c('A리그','축구','TOTAL',.571,.571,{pick:'오버'})));assert(N.r1125Ok(c('라리가','축구','TOTAL',.574,.574,{pick:'언더'})));
assert(!N.r1125Ok(c('EPL','축구','TOTAL',.70,null,{pick:'언더'})),'weekday Betman-only still out');
/* R1289: KBL 일반승 is 60% again (tested in r1289), so the 57% step is checked on a KBL 핸디 */assert(N.r1125Ok(c('KBL','농구','HANDICAP',.574,null,{line:-1.5})),'KBL 60% → 57%');assert(!O.r1125Ok(c('KBL','농구','HANDICAP',.574,null,{line:-1.5})));
assert(!N.r1125Ok({...c('EPL','축구','MONEYLINE',.70,.70),x:{league:'FA컵',sport:'축구',marketFamily:'MONEYLINE',date:'2026-12-22'}}),'cup 일반승 block stays');
// r991Ok / r1005Bad: 언더 3.5+ and 플핸 +2 64% → 57%, soccer 핸디 58% → 57%, 오버 56% stays
const u=(p,L,pick='언더',fam='TOTAL',lg='EFL챔')=>({x:{sport:'축구',league:lg,marketFamily:fam,line:L},pick,p});
assert(N.r991Ok(u(.57,3.5)));assert(!N.r1005Bad(u(.57,3.5)));assert(!O.r991Ok(u(.57,3.5)));
assert(N.r991Ok(u(.57,2,'승','HANDICAP')));assert(!O.r991Ok(u(.62,2,'승','HANDICAP')));assert(N.r991Ok(u(.57,-1,'패','HANDICAP')));assert(!N.r991Ok(u(.565,-1,'패','HANDICAP')));
assert(N.r991Ok(u(.565,2.5,'오버')),'오버 56% stays');assert(N.r991Ok(u(.57,2.5,'언더','TOTAL','UCL')));
// r1025Ok: 농구 핸디·오버 64%, 축구 핸디 62%, weak leagues 62%, 축구 일반승 multi 72% → 57%
assert(N.r1025Ok(c('KBL','농구','HANDICAP',.57,null)));assert(!O.r1025Ok(c('KBL','농구','HANDICAP',.60,null)));
assert(N.r1025Ok(c('NBA','농구','TOTAL',.57,.57,{pick:'오버'})));assert(N.r1025Ok(c('EPL','축구','HANDICAP',.57,.57)));
assert(N.r1025Ok(c('세리에A','축구','MONEYLINE',.57,.57)));assert(!O.r1025Ok(c('세리에A','축구','MONEYLINE',.65,.65)));assert(!N.r1025Ok(c('세리에A','축구','MONEYLINE',.56,.56)));
// r987Ok: NBA 핸디 58% → 57%, NBA 오버 56% stays
assert(N.r987Ok(c('NBA','농구','HANDICAP',.57,.57)));assert(!O.r987Ok(c('NBA','농구','HANDICAP',.57,.57)));
// r782Ok: 국내 58% → 57%, 플핸 63% → 57%
assert(N.r782Ok(c('KBL','농구','MONEYLINE',.574,null)));assert(!O.r782Ok(c('KBL','농구','MONEYLINE',.574,null)));
assert(N.r782Ok(c('EPL','축구','HANDICAP',.57,.57,{kind:'플핸'})));assert(!O.r782Ok(c('EPL','축구','HANDICAP',.60,.60,{kind:'플핸'})));
// marking cut and pre-kick-off cut use 57%
const Q=x=>"(typeof R1237!=='undefined'&&R1237.on?Math.min(R1237.p,"+x+"):"+x+")";
assert(s.includes("NBA'?keep45?.40:.55/* R892 (owner 11/13 07:59 \"55미만은 안나오게 해야지\") */:"+Q('.58')+";"));
assert(s.includes("?.55:r1134Ou(m,m.finalPick)?"+Q('R1134.ou')+":"+Q('.58')+";"));
assert(s.includes("why:'적중확률 57% 미만 · 분석만'"));
// blocks kept
assert(s.includes('const R1200={on:true,max:1.45};'));assert(s.includes('minOdds:1.31'));
console.log('r1237 ok');
