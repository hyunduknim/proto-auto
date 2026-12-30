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
// soccer 승무패 needs 58% overseas; the 경기력 model may not rate that side under 45%
let r=core('축구',[mk('MONEYLINE',[['승',1.5],['무',3.8],['패',5.5]],{'승':.59,'무':.25,'패':.16},null)],[vm('MONEYLINE',{'승':.47,'무':.28,'패':.25})]);assert.strictEqual(r.l,'승');assert.strictEqual(r.pm,.47);
r=core('축구',[mk('MONEYLINE',[['승',1.55],['무',3.6],['패',5]],{'승':.57,'무':.27,'패':.16},null)],[vm('MONEYLINE',{'승':.6,'무':.2,'패':.2})]);assert(r.none&&r.why==='p',JSON.stringify(r));
// model against -> pass
r=core('축구',[mk('MONEYLINE',[['승',1.5],['무',3.8],['패',5.5]],{'승':.64,'무':.22,'패':.14},null)],[vm('MONEYLINE',{'승':.40,'무':.3,'패':.30})]);assert(r.none&&r.why==='m',JSON.stringify(r));
// no model -> overseas and Betman only
r=core('축구',[mk('MONEYLINE',[['승',1.5],['무',3.8],['패',5.5]],{'승':.64,'무':.22,'패':.14},null)],null);assert.strictEqual(r.l,'승');assert.strictEqual(r.pm,null);
// totals: 55% is the bar, model matched by line
r=core('농구',[mk('TOTAL',[['언더',1.7],['오버',1.95]],{'언더':.56,'오버':.44},null,'210.5')],[vm('TOTAL',{'언더':.53,'오버':.47},210.5)]);assert.strictEqual(r.l,'언더');
r=core('농구',[mk('TOTAL',[['언더',1.7],['오버',1.95]],{'언더':.54,'오버':.46},null,'210.5')],[vm('TOTAL',{'언더':.53,'오버':.47},210.5)]);assert(r.none&&r.why==='p');
r=core('농구',[mk('TOTAL',[['언더',1.7],['오버',1.95]],{'언더':.56,'오버':.44},null,'210.5')],[vm('TOTAL',{'언더':.40,'오버':.60},212.5)]);assert.strictEqual(r.l,'언더');
r=core('농구',[mk('TOTAL',[['언더',1.7],['오버',1.95]],{'언더':.56,'오버':.44},null,'210.5')],[vm('TOTAL',{'언더':.40,'오버':.60},210.5)]);assert(r.none&&r.why==='m');
// odds 1.40-2.20 and Betman favourite
r=core('야구',[mk('MONEYLINE',[['승',1.35],['패',3.0]],{'승':.72,'패':.28},null)],[vm('MONEYLINE',{'승':.7,'패':.3})]);assert(r.none&&r.why==='low');
r=core('농구',[mk('TOTAL',[['언더',1.9],['오버',1.75]],{'언더':.6,'오버':.4},null,'210.5')],[vm('TOTAL',{'언더':.6,'오버':.4},210.5)]);assert(r.none&&r.why==='fav');
// a plain pick goes before a 플핸
r=core('축구',[mk('HANDICAP',[['승',2.4],['패',1.45]],{'승':.33,'패':.67},null,'-1'),mk('TOTAL',[['언더',1.6],['오버',2.1]],{'언더':.6,'오버':.4},null,'2.5')],[vm('HANDICAP',{'승':.35,'패':.65},-1),vm('TOTAL',{'언더':.55,'오버':.45},2.5)]);assert.strictEqual(r.f,'TOTAL');
assert(src.includes('try{r1117Step(state,Date.now());}')&&src.includes('r1117:(()=>{try{return r1117Pub(r1459Ana(state));}')&&src.includes("if(R1117.on&&!(typeof R1238!=='undefined'&&R1238.on))h+=R1228.on?r1228Fold(")&&src.includes(":r1117Box(st,m);let ex="));
const a=src.indexOf('const R1117=',src.indexOf('const R1117=')+5);assert(!src.slice(a,a+12000).includes('${')&&!src.slice(a,a+12000).includes('`'));
console.log('r1117 ok');
// R1117c: record period — weekday resets at midnight KST, Sat/Sun/holidays run on until 7:00 KST of the next working day
{const H=src.match(/const R1117H=\[[^\]]*\];/g);assert(H&&H.length===2&&H[0]===H[1]);const f=(at)=>{const i=src.indexOf('function r1117Per(',at);const j=src.indexOf('\n',i);return [src.slice(i,j),j];};const [p1,q1]=f(0),[p2]=f(q1);assert.strictEqual(p1,p2);
const per=new Function(H[0]+p1+';return r1117Per;')(),T=x=>Date.parse(x+'+09:00'),D=t=>new Date(t+9*3600e3).toISOString().slice(0,16);
assert.strictEqual(D(per(T('2026-12-15T10:00:00')).s),'2026-12-15T00:00');assert.strictEqual(per(T('2026-12-15T10:00:00')).k,'day');
assert.strictEqual(D(per(T('2026-12-19T10:00:00')).s),'2026-12-19T00:00');assert.strictEqual(per(T('2026-12-19T10:00:00')).k,'rest');
assert.strictEqual(D(per(T('2026-12-21T03:00:00')).s),'2026-12-19T00:00');assert.strictEqual(D(per(T('2026-12-21T03:00:00')).e),'2026-12-21T07:00');
assert.strictEqual(D(per(T('2026-12-21T08:00:00')).s),'2026-12-21T07:00');
// 12/25 Fri holiday + weekend: one period from Fri 00:00 to Mon 7:00
assert.strictEqual(D(per(T('2026-12-27T12:00:00')).s),'2026-12-25T00:00');assert.strictEqual(D(per(T('2026-12-28T06:59:00')).s),'2026-12-25T00:00');assert.strictEqual(D(per(T('2026-12-28T07:01:00')).s),'2026-12-28T07:00');
console.log('r1117 period ok');}
// R1117d: 경기분석 redraw keeps the card at the top of the screen in place
assert(src.includes("let ak=null,ao=0,at=0;")&&src.includes("R1128c")&&src.includes("window.scrollBy({top:dy,behavior:'instant'})"));
console.log('r1117 anchor ok');
// R1127: 경기분석 swaps only changed cards and waits while the reader scrolls
assert(src.includes("if(el.innerHTML&&Date.now()-r897Act<1500)")&&src.includes("lst.insertBefore(nodes[i],lst.children[i]||null)")&&src.includes("R1128b")&&src.includes("#r897Panel{overflow-anchor:none}"));
console.log('r1127 calm redraw ok');
