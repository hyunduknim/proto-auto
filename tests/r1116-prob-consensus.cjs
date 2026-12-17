// R1116: 🎯 확률합의 추천 — server and page copies of r1116Core must match, and the three rules must hold.
const fs=require('fs'),path=require('path'),assert=require('assert');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
const grab=(from,start)=>{const i=src.indexOf(start,from);assert(i>=0,start);const j=src.indexOf('\n',i);return [src.slice(i,j),j];};
const [c1,e1]=grab(0,'function r1116Core(');
const [c2]=grab(e1,'function r1116Core(');
// the core is one function spread over a few lines: take up to the next function
const full=(at)=>{const i=src.indexOf('function r1116Core(',at);const j=src.indexOf('\nfunction ',i+10);return [src.slice(i,j),j];};
const [f1,j1]=full(0),[f2]=full(j1);
assert.strictEqual(f1,f2,'server and page copies of r1116Core differ');
const K=src.match(/const R1116=\{[^}]*\};/g);assert(K&&K.length===2&&K[0]===K[1],'R1116 constants differ');
const core=new Function(K[0]+f1+';return r1116Core;')();
const mk=(f,ch,pin,avg,ln=null)=>({f,ln,ch:ch.map(([l,o])=>({l,o})),pin,avg});
// soccer 승무패: 58% is not enough (60% needed)
let r=core('축구',[mk('MONEYLINE',[['승',1.55],['무',3.6],['패',5]],{'승':.58,'무':.25,'패':.17},null)]);assert(r.none&&r.why==='p',JSON.stringify(r));
// 61% passes, 강력 below 62
r=core('축구',[mk('MONEYLINE',[['승',1.5],['무',3.8],['패',5.5]],{'승':.61,'무':.24,'패':.15},{'승':.60,'무':.25,'패':.15})]);assert.strictEqual(r.l,'승');assert.strictEqual(r.g,'y');assert(Math.abs(r.p-.607)<.002);
// odds under 1.40 is skipped, the next market wins
r=core('농구',[mk('MONEYLINE',[['승',1.25],['패',3.2]],{'승':.78,'패':.22},null),mk('TOTAL',[['언더',1.7],['오버',1.95]],{'언더':.58,'오버':.42},null,'210.5')]);assert.strictEqual(r.f,'TOTAL');assert.strictEqual(r.l,'언더');
// Betman must rate the same side the most likely
r=core('농구',[mk('TOTAL',[['언더',1.9],['오버',1.75]],{'언더':.58,'오버':.42},null,'210.5')]);assert(r.none&&r.why==='fav');
// 배구 needs Pinnacle
r=core('배구',[mk('MONEYLINE',[['승',1.5],['패',2.4]],null,{'승':.64,'패':.36})]);assert(r.none==='wait');
// no overseas price at all = wait
r=core('축구',[mk('MONEYLINE',[['승',1.5],['무',3.8],['패',5.5]],null,null)]);assert.strictEqual(r.none,'wait');
// 강력
r=core('야구',[mk('MONEYLINE',[['승',1.45],['패',2.5]],{'승':.65,'패':.35},null)]);assert.strictEqual(r.g,'g');
assert(src.includes('if(R1116.on)return r1116Card(m)+r1182Line(m);')&&src.includes('if(R1116.on)return r1116Chip(m);')&&src.includes('try{r1116Step(state,Date.now());}'));
// page script must stay free of template holes
const a=src.indexOf('const R1116=',src.indexOf('const R1116=')+5);assert(!src.slice(a,a+12000).includes('${'));
// a 플핸 that passes yields to a plain pick that also passes
r=core('축구',[mk('HANDICAP',[['승',2.4],['패',1.45]],{'승':.35,'패':.65},null,'-1'),mk('TOTAL',[['언더',1.6],['오버',2.1]],{'언더':.59,'오버':.41},null,'2.5')]);assert.strictEqual(r.f,'TOTAL');
r=core('축구',[mk('HANDICAP',[['승',2.4],['패',1.45]],{'승':.35,'패':.65},null,'-1')]);assert.strictEqual(r.plus,true);
console.log('r1116 ok');
