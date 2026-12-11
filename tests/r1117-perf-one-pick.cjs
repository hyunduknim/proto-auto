// R1117: ⭐ 경기력 추천픽 — server and page copies of r1117Core must match, and the rules must hold.
const fs=require('fs'),path=require('path'),assert=require('assert');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
const full=(at)=>{const i=src.indexOf('function r1117Core(',at);assert(i>=0);const j=src.indexOf('\nfunction ',i+10);return [src.slice(i,j),j];};
const [f1,j1]=full(0),[f2]=full(j1);
assert.strictEqual(f1,f2,'server and page copies of r1117Core differ');
const K=src.match(/const R1117=\{[^}]*\};/g);assert(K&&K.length===2&&K[0]===K[1],'R1117 constants differ');
const core=new Function(K[0]+f1+';return r1117Core;')();
const mk=(f,ch,pin,avg,ln=null)=>({f,ln,ch:ch.map(([l,o])=>({l,o})),pin,avg});
const vm=(fam,rows,line=null)=>({fam,line,rows:Object.entries(rows).map(([l,p])=>({l,p}))});
// soccer 승무패 needs 62% overseas and the 경기력 model on the same side (50%+)
let r=core('축구',[mk('MONEYLINE',[['승',1.5],['무',3.8],['패',5.5]],{'승':.63,'무':.23,'패':.14},null)],[vm('MONEYLINE',{'승':.55,'무':.25,'패':.20})]);assert.strictEqual(r.l,'승');assert.strictEqual(r.pm,.55);
r=core('축구',[mk('MONEYLINE',[['승',1.55],['무',3.6],['패',5]],{'승':.61,'무':.25,'패':.14},null)],[vm('MONEYLINE',{'승':.6,'무':.2,'패':.2})]);assert(r.none&&r.why==='p',JSON.stringify(r));
// model disagrees -> pass
r=core('축구',[mk('MONEYLINE',[['승',1.5],['무',3.8],['패',5.5]],{'승':.64,'무':.22,'패':.14},null)],[vm('MONEYLINE',{'승':.45,'무':.3,'패':.25})]);assert(r.none&&r.why==='m',JSON.stringify(r));
// no model -> pass
r=core('축구',[mk('MONEYLINE',[['승',1.5],['무',3.8],['패',5.5]],{'승':.64,'무':.22,'패':.14},null)],null);assert(r.none&&r.why==='nom');
// totals match the model by line; 58% is the bar
r=core('농구',[mk('TOTAL',[['언더',1.7],['오버',1.95]],{'언더':.59,'오버':.41},null,'210.5')],[vm('TOTAL',{'언더':.53,'오버':.47},210.5)]);assert.strictEqual(r.l,'언더');
r=core('농구',[mk('TOTAL',[['언더',1.7],['오버',1.95]],{'언더':.57,'오버':.43},null,'210.5')],[vm('TOTAL',{'언더':.53,'오버':.47},210.5)]);assert(r.none&&r.why==='p');
r=core('농구',[mk('TOTAL',[['언더',1.7],['오버',1.95]],{'언더':.59,'오버':.41},null,'210.5')],[vm('TOTAL',{'언더':.53,'오버':.47},212.5)]);assert(r.none&&r.why==='nom');
// odds 1.40-2.20 and Betman favourite
r=core('야구',[mk('MONEYLINE',[['승',1.35],['패',3.0]],{'승':.72,'패':.28},null)],[vm('MONEYLINE',{'승':.7,'패':.3})]);assert(r.none&&r.why==='low');
r=core('농구',[mk('TOTAL',[['언더',1.9],['오버',1.75]],{'언더':.6,'오버':.4},null,'210.5')],[vm('TOTAL',{'언더':.6,'오버':.4},210.5)]);assert(r.none&&r.why==='fav');
// a plain pick goes before a 플핸
r=core('축구',[mk('HANDICAP',[['승',2.4],['패',1.45]],{'승':.33,'패':.67},null,'-1'),mk('TOTAL',[['언더',1.6],['오버',2.1]],{'언더':.6,'오버':.4},null,'2.5')],[vm('HANDICAP',{'승':.35,'패':.65},-1),vm('TOTAL',{'언더':.55,'오버':.45},2.5)]);assert.strictEqual(r.f,'TOTAL');
assert(src.includes('try{r1117Step(state,Date.now());}')&&src.includes('r1117:(()=>{try{return r1117Pub(state);}')&&src.includes('if(R1117.on)h+=r1117Box(st,m);'));
const a=src.indexOf('const R1117=',src.indexOf('const R1117=')+5);assert(!src.slice(a,a+12000).includes('${')&&!src.slice(a,a+12000).includes('`'));
console.log('r1117 ok');
