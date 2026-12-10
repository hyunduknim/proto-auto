const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(s.includes('<button id="tabBest3"'));assert.ok(s.includes('<section id="r1108Panel" class="r617Panel"></section>'));assert.ok(s.includes("activeView=['best3',"));
const b=s.slice(s.indexOf('let r1108Tab='),s.indexOf('/* R1000 client: 🔥 배당 급변'));assert.ok(!b.includes('`')&&!b.includes('${'));assert.ok(!/onclick="r1108[A-Za-z]*[=(]\\'/.test(b),'quotes escaped for template');
console.log('r1108 ok');
