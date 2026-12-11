const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
const b=s.slice(s.indexOf('let r1108Tab='),s.indexOf('/* R1000 client: 🔥 배당 급변'));
assert.ok(!b.includes("'seventy'"),'70%↑ tab removed');assert.ok(!b.includes('r1108Seventy'),'70%↑ list removed');
assert.ok(b.includes("['best','🏆 BEST'],['calc',"));assert.ok(s.includes('.r1108Tabs{display:grid;grid-template-columns:repeat(3,1fr);'));
console.log('r1112 ok');
