// R1155: the site keeps the first time each game was listed and first priced by Betman.
const fs=require('fs'),assert=require('assert');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const a=src.indexOf('const R1155='),b=src.indexOf('function r771Pick(',a);assert(a>0&&b>a);
const f=new Function('validChoices',src.slice(a,b)+';return {r1155Step,r1155Sum};')(m=>(m.choices||[]).filter(c=>c.odds>1));
const st={markets:[{gmTs:1,date:'2026-12-15',time:'19:00',home:'A',away:'B',sport:'농구',league:'KBL',choices:[]}]};
const t0=Date.parse('2026-12-14T15:00:00Z');f.r1155Step(st,t0);
st.markets[0].choices=[{label:'승',odds:1.5},{label:'패',odds:2.3}];f.r1155Step(st,t0+3600e3);f.r1155Step(st,t0+7200e3);
const e=Object.values(st.r1155.g)[0];assert.strictEqual(e.ls,t0);assert.strictEqual(e.pa,t0+3600e3,'first priced time kept');
const S=f.r1155Sum(st);assert.strictEqual(S.by.KBL.n,1);assert.strictEqual(S.by.KBL.hours[1],1,'01시 KST');assert.strictEqual(S.rows[0].hBefore,18);
assert(src.includes("try{r1155Step(state,now);}catch(_){}"));console.log('r1155 ok');
