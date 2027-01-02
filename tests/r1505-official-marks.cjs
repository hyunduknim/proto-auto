// R1505: the recent-form marks and the 최근 10경기 line of KBL · WKBL · V-리그 cards come from Betman's official results; display only
const fs=require('fs'),path=require('path'),assert=require('assert');
const s=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8'),a=s.indexOf('const R1505C='),b=s.indexOf('function r575Date(');
assert(a>0&&b>a);const block=s.slice(a,b);assert(!/`|\$\{/.test(block),'page code without template marks');
let calls=0,rn=0;const row=(d,r,x,y)=>[d,1,'상대',x,y,r];
const P={h:[row('2026-12-31',1,92,90),row('2026-12-28',1,104,75),row('2026-12-26',1,87,78),row('2026-12-24',-1,70,85),row('2026-12-20',-1,76,82),row('2026-12-19',-1,90,101)],a:[row('2026-12-30',-1,1,3)]};
const mk=ok=>new Function('fetch','r1370Grp','e','state','render',block+';return {R1505C,r573Dots,r1505Sum,r1505Load,r1505Is};')((u,x)=>{calls++;const q=JSON.parse(x.body).g;assert.deepStrictEqual(q[0],['KBL','KT','소노','2027-01-02']);return ok?Promise.resolve({json:async()=>({n:9,P:q.map(()=>P)})}):Promise.reject(new Error('x'));},m=>m.league,x=>x,{},()=>{rn++;});
const old={home:{matches:['승','승','승','승','승'].map(outcome=>({outcome}))},away:{matches:[{outcome:'승'}]}};
const m={league:'KBL',home:'KT',away:'소노',date:'2027-01-02',teamData:old},epl={league:'EPL',home:'KT',away:'소노',date:'2027-01-02',teamData:old};
const t=h=>(h.match(/>[승무패]</g)||[]).map(x=>x[1]).join('');
(async()=>{let F=mk(true);const keep=JSON.stringify(m);assert.strictEqual(t(F.r573Dots(m,'home')),'','nothing before the answer');assert.strictEqual(t(F.r573Dots(epl,'home')),'승승승승승','other leagues as before');
F.r1505Load({markingGames:[m,m,epl]});await new Promise(r=>setTimeout(r,5));assert.strictEqual(calls,1);assert.strictEqual(rn,1);F.r1505Load({markingGames:[m]});assert.strictEqual(calls,1,'no second call for the same games');
assert.strictEqual(t(F.r573Dots(m,'home')),'승승승패패');assert.strictEqual(t(F.r573Dots(m,'away')),'패');assert.deepStrictEqual(F.r1505Sum(m,'home'),{n:6,w:3,d:0,l:3,gf:519,ga:511});assert.strictEqual(JSON.stringify(m),keep,'the stored record is not touched');
F.R1505C.on=false;assert.strictEqual(t(F.r573Dots(m,'home')),'승승승승승','off switch');
F=mk(false);F.r1505Load({markingGames:[m]});await new Promise(r=>setTimeout(r,5));assert.strictEqual(t(F.r573Dots(m,'home')),'','a failed answer shows nothing');assert.strictEqual(rn,1);console.log('r1505 ok');})().catch(e=>{console.error(e);process.exit(1);});
