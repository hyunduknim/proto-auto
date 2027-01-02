// R1507 (evening check 1/2): a cup game Betman did not sell counts in 최근 5경기 and the score list of a soccer card
const fs=require('fs'),path=require('path'),assert=require('assert/strict');const s=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
const x=s.indexOf('const R1507C={on:true}'),y=s.indexOf('function r1420Last(',x);assert(x>0&&y>x);const page=s.slice(x,y);assert(!/`|\$\{|\\/.test(page),'page code sits in a template');
const {R1507C,r1507Mix}=new Function(page+';return {R1507C,r1507Mix};')();
const B=(d,a,b)=>[d,1,'x',a,b,Math.sign(a-b)],t=(date,gf,ga,competition,opponent)=>({date,gf,ga,competition,opponent,home:false});
const G={h:[B('2026-12-21',2,0),B('2026-12-13',2,2)],a:[B('2026-12-20',3,2)]},m={sport:'축구',date:'2027-01-02',teamData:{home:{matches:[t('2026-12-20',2,0,'Spanish LALIGA','Celta Vigo'),t('2026-12-17',5,0,'Spanish Copa del Rey','Arosa'),t('2026-12-28',9,0,'Club Friendly','z'),t('2027-01-02',1,0,'Spanish LALIGA','today')]},away:{matches:[t('2026-12-20',3,2,'Spanish LALIGA','a')]}}};
const o=r1507Mix(m,G);assert.deepEqual(o.h.map(r=>r[0]),['2026-12-21','2026-12-17','2026-12-13'],'the cup game goes in by date, a date one day off is the same game, no friendly and not today');assert.deepEqual([o.h[1][5],o.h[1][11],o.h7,o.a7],[1,'컵',1,undefined]);assert.equal(o.a,G.a);assert.equal(G.h.length,2,'the input stays');
assert.equal(r1507Mix(Object.assign({},m,{sport:'농구'}),G),G);assert.equal(r1507Mix(Object.assign({},m,{teamData:null}),G),G);assert.equal(r1507Mix(m,null),null);R1507C.on=false;assert.equal(r1507Mix(m,G),G);
console.log('r1507 ok');
