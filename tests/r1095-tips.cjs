// R1095: 💡 경기 전 팁 — Claude tips (picks.json "tips") + automatic tips for every game
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(s.includes('state.r1095Tips=r1095Clean(j?.tips);'));assert.ok(s.includes('r1095:state.r1095Tips||null,'));
assert.ok(s.includes("{const t95=r1095Html();if(t95)h=t95+"));
const blk=s.slice(s.indexOf('function r1095Auto('),s.indexOf('/* R1000 client: 🔥 배당 급변'));assert.ok(!blk.includes('`')&&!blk.includes('${'));
const f=new Function('r1077Mk','r560N',blk+';return r1095Auto;');
const t=f(()=>[{f:'MONEYLINE',ch:[{l:'승',o:1.53,pp:.606},{l:'무',o:3.85,pp:.21},{l:'패',o:4,pp:.184}]},{f:'HANDICAP',ch:[{l:'승',o:4.55,pp:.195,lab:'A -2 승'},{l:'무',o:4.45,pp:.184},{l:'패',o:1.39,pp:.621,lab:'B +2 승'}]}],x=>x)({sport:'축구',home:'A',away:'B',date:'2026-12-10',time:'05:00',league:'EFL챔'});
assert.equal(t.tip,'B +2 승','soccer 일반승 under 62% skipped');assert.equal(t.lv,'추천');
const sh=fs.readFileSync('tools/claude-picks/tips.sh','utf8');assert.ok(sh.includes('["강추","추천","소액","패스"]'));
console.log('r1095 ok');
