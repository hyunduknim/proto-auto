// R1173: NBA 공식 부상 리포트 — display only. Matching by time + team names; marking code (r644Apply) untouched.
const fs=require('fs'),path=require('path'),assert=require('assert');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
const fn=n=>{const i=src.indexOf('function '+n+'(');assert(i>=0,n);const j=src.indexOf('\nfunction ',i+10);const k=src.indexOf('function ',i+10);return src.slice(i,Math.min(j<0?1e9:j,k<0?1e9:k));};
const K=src.match(/const R1173=\{[^}]*\};/);assert(K);
const sim=(a,b)=>({'보스턴셀틱스':{'Boston Celtics':1},'올랜도매직':{'Orlando Magic':1}}[a]||{})[b]||0;
const f=new Function('r507NameSim','gameTimeMs','r644Is',K[0]+fn('r1173EtMs')+fn('r1173Side')+fn('r1173Find')+';return {r1173EtMs,r1173Find};')((s,sp,a,b)=>sim(a,b),m=>Date.parse(m.date+'T'+m.time+':00+09:00'),m=>m.league==='NBA');
// 07:00 PM ET on 12/16 (EST, UTC-5) = 00:00 UTC 12/17 = 09:00 KST 12/17
assert.strictEqual(f.r1173EtMs('2026-12-16','07:00'),Date.parse('2026-12-17T00:00:00Z'));
assert.strictEqual(f.r1173EtMs('2026-07-01','07:30'),Date.parse('2026-07-01T23:30:00Z'));// EDT
assert.strictEqual(f.r1173EtMs('2026-12-16','12:00'),Date.parse('2026-12-16T17:00:00Z'));
const st={r1173:{rep:'12/16 11:00',games:[{date:'2026-12-16',time:'07:00',homeName:'Orlando Magic',awayName:'Boston Celtics',teams:{'Boston Celtics':{players:[{name:'Jayson Tatum',status:'Out'},{name:'Jaylen Brown',status:'Questionable'},{name:'X Y',status:'Probable'}]},'Orlando Magic':{players:[],notSubmitted:true}}}]}};
const m={league:'NBA',home:'올랜도매직',away:'보스턴셀틱스',date:'2026-12-17',time:'09:00'};
const r=f.r1173Find(st,m);assert(r);assert.deepStrictEqual(r.a.o,['Jayson Tatum']);assert.deepStrictEqual(r.a.q,['Jaylen Brown']);assert.strictEqual(r.h.ns,true);
assert.strictEqual(f.r1173Find(st,{...m,time:'13:00'}),null,'time too far');
// display only: r644Apply (the marking cut) never reads r1173
const ap=fn('r644Apply');assert(!/r1173/.test(ap));
console.log('r1173 ok');
