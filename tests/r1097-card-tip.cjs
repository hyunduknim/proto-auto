const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(s.includes("r1089Fav(m)+(R1203.on?'':r1182Line(m))+(r1178Badge(m)||r1219Bet(m)||r1219Calm(m))+r1220Lu(m)+r1097Tip(m);"));const b=s.slice(s.indexOf('function r1097Tip('),s.indexOf('/* R1000 client: 🔥 배당 급변'));assert.ok(!b.includes('`'));console.log('r1097 ok');
