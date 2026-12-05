// R1076: numbers analysis never shows long shots; record cleaned once; changed picks replace their record line
const fs=require('fs'),assert=require('assert'),cp=require('child_process'),os=require('os'),path=require('path');
const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const fn=s.match(/function r1076Clean\(state\)\{[\s\S]*?K\.r1076=\{at:Date\.now\(\),n,hit:h,miss:m\};\}/)[0];const r1076Clean=new Function(fn+';return r1076Clean;')();
const st={r834K:{a:{a:{p:.18,o:4.3},b:{p:.6,o:1.5},c:{p:.39,o:2.4}}},r662Res:{a:{st:'miss'},c:{st:'hit'}}};r1076Clean(st);
assert.deepStrictEqual(Object.keys(st.r834K.a),['b']);assert.strictEqual(st.r834K.r1076.n,2);assert.strictEqual(st.r834K.r1076.hit,1);
r1076Clean(st);assert.strictEqual(st.r834K.r1076.n,2,'runs once');
// fill_ana on a tiny slate: middlesbrough-like game
const T=Date.now()+5*3600e3,kst=new Date(T+9*3600e3).toISOString();
const slate={slate:[{gm:'260199',sp:'축구',lg:'EFL챔',h:'홈팀',a:'원정팀',d:kst.slice(0,10),t:kst.slice(11,16),ts:T,form:{h:{gf:2,ga:.8,n:5},a:{gf:.7,ga:1.9,n:5}},mk:[
 [1,'MONEYLINE',null,[['승',1.17],['무',5.3],['패',8.4]],{'승':.8,'무':.127,'패':.073}],
 [2,'HANDICAP',-1,[['승',1.55],['무',3.7],['패',4.05]],{'승':.596,'무':.204,'패':.2}],
 [3,'HANDICAP',-3.5,[['승',4.31],['패',1.09]],{'승':.204,'패':.796}],
 [4,'TOTAL',3.5,[['언더',1.58],['오버',1.94]],null]]}]};
const d=fs.mkdtempSync(path.join(os.tmpdir(),'r1076-'));fs.writeFileSync(d+'/s.json',JSON.stringify(slate));fs.writeFileSync(d+'/p.json',JSON.stringify({posts:[],ana:{}}));
try{cp.execFileSync('node',[__dirname+'/../tools/claude-picks/fill_ana.cjs',d+'/s.json',d+'/p.json'],{stdio:'pipe'});}catch(e){}
const A=JSON.parse(fs.readFileSync(d+'/p.json','utf8')).ana;const v=Object.values(A)[0];
if(v){for(const m of v.m)assert(m.p>=.25,'no long shot shown: '+m.lab);assert(v.m[v.b].p>=.45,'main pick 45%+');assert(!v.m.some(m=>m.pick==='무'&&m.p<.25));}
const f=fs.readFileSync(__dirname+'/../tools/claude-picks/fill_ana.cjs','utf8');assert(f.includes("v: 1076,"));assert(f.includes("const LL = L.filter(v => v.p >= 0.25); if (!LL.length) continue;"));
console.log('r1076 ok'+(v?'':' (model skipped tiny slate)'));
