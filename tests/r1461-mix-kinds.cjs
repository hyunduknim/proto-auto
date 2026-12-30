// R1461 (형님 12/31 03:26 "너무 극단적인것 같은데?"): near ties go to another kind when a day leans to one kind
const fs=require('fs'),cp=require('child_process'),assert=require('assert/strict'),os=require('os');
const sh=fs.readFileSync(__dirname+'/../tools/claude-picks/perf.sh','utf8'),i=sh.indexOf('const R1461={'),j=sh.indexOf('/* R1354 (형님');assert.ok(i>0&&j>i&&!sh.slice(i,j).includes("'"));
const run=(a,old,off)=>{const f=os.tmpdir()+'/r1461-'+process.pid+'.js';fs.writeFileSync(f,'const a='+JSON.stringify(a)+',c={perf:'+JSON.stringify(old||{})+'};'+sh.slice(i,j).replace(/\\x27/g,"'")+';console.log("OK")');const r=cp.spawnSync('node',[f],{env:{...process.env,R1366_NOW:String(Date.UTC(2026,11,31)),R1461_OFF:off?'1':''},encoding:'utf8'});return r.status===0?'OK':r.stderr;};
const o=(f,ln,l,p,od,g,x)=>({f,ln,l,p,od,g,...(x?{x}:{})}),pk=q=>({f:q.f,ln:q.ln,l:q.l}),D='2027-01-02',R=[['순위','5승 3무 2패']];
const G=(mx,ex,n=0,more)=>({d:D,t:'04:30',rows:R,ex,pk:pk(mx[n]),mx,...more});
// away favourite: +2 플핸 top, away win .015 behind; and one with a wide gap
const near=(g=4)=>[o('HANDICAP',2,'승',.62,1.5,4),o('MONEYLINE',null,'패',.605,1.44,g),o('TOTAL',2.5,'오버',.497,1.69,4)],wide=()=>[o('HANDICAP',2,'승',.67,1.35,4),o('MONEYLINE',null,'패',.56,1.65,5),o('TOTAL',2.5,'언더',.4,2.1,4)];
const K=n=>'270001|홈'+n+'|원정'+n,day=(...v)=>Object.fromEntries(v.map((x,n)=>[K(n),x]));
const A=()=>day(G(near(),[.7,1.5]),G(wide(),[1.1,1.6]),G(wide(),[1.1,1.6]),G(wide(),[1.1,1.6]),G(near(),[.7,1.5]));
let r=run(A());assert.match(r,/쏠렸습니다/);assert.ok(r.includes(K(0)+' → MONEYLINE,0,패')&&r.includes(K(4)+' → MONEYLINE,0,패')&&!r.includes(K(1)),r);
const mv=(x)=>({...x,pk:pk(x.mx[1]),mv:'두 픽이 거의 같아서 아스널 승으로'});let B=A();B[K(0)]=mv(B[K(0)]);B[K(4)]=mv(B[K(4)]);assert.equal(run(B),'OK','옮기면 통과, 차이가 큰 경기는 그대로');
assert.equal(run(A(),null,true),'OK','끄면 예전대로');assert.equal(run(A(),A()),'OK','이미 올라간 픽은 안 건드림');
assert.equal(run(day(G(near(),[.7,1.5]),G(wide(),[1.1,1.6]),G(wide(),[1.1,1.6]))),'OK','3경기까지는 그대로');
B=A();B[K(0)]=G(near(3),[.7,1.5]);B[K(4)]=G(near(),[1,1.2]);B[K(4)].ex=[1.2,1.2];assert.equal(run(B),'OK','분석이나 예상 점수가 반대면 그대로');
{const z=o('TOTAL',2.5,'언더',.6,1.6,5),e=o('TOTAL',2.5,'오버',.4,2.1,4),y=o('MONEYLINE',null,'승',.6,1.5,6),w=o('HANDICAP',-1,'승',.6,1.5,5);const C=day(mv(G([o('HANDICAP',2,'승',.62,1.5,4),y],[1.6,1])),G([z,e],[1,1]),G([w,e],[2.2,.5]),G([y,e],[1.6,1]));assert.match(run(C),/mv 를 빼고/,'쏠림이 없으면 옮기지 않음');}
{/* a line-up check of a moved pick passes without a recount */const old=A();old[K(0)]=mv(old[K(0)]);const v={...old[K(0)],lu:{at:'03:40',ch:false,txt:'선발 예상대로'}};assert.equal(run({[K(0)]:v},{[K(0)]:old[K(0)]}),'OK');}
{/* NBA: half */const N=['호크스','셀틱스','네츠','호네츠','불스','닉스','썬더','매직'],u=()=>[o('TOTAL',225.5,'언더',.54,1.78,6),o('HANDICAP',-3.5,'패',.53,1.8,5)],a={};for(let n=0;n<4;n++)a['270001|'+N[2*n]+'|'+N[2*n+1]]={d:D,t:'10:00',rows:[],ex:[110,109],pk:pk(u()[0]),mx:u()};r=run(a);assert.equal((r.match(/HANDICAP,-3.5,패/g)||[]).length,2,r);}
console.log('r1461 ok');
