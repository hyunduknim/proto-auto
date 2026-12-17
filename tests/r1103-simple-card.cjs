const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(s.includes('const R1103={on:true};'));assert.ok(s.includes('function r1086Odds(m){if(R1116.on)return r1116Card(m)+r1182Line(m);if(R1103.on)return r1103Odds(m)+r1182Line(m);'));
const b=s.slice(s.indexOf('function r1103Odds('),s.indexOf('function r1086Odds(m){'));assert.ok(!b.includes('`')&&!b.includes('${'));assert.ok(b.includes('자세히 보기'));console.log('r1103 ok');
