// R1088: Highlightly soccer prediction / line-ups / news reach the 경기분석 sources box
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(s.includes("hl:f.hl&&(f.hl.pr||f.hl.lu||(f.hl.nw||[]).length)?"));
assert.ok(s.includes("rows.push(['🔮','하이라이틀리 경기 예측'"));assert.ok(s.includes("vote.push(['하이라이틀리',ph>pa?'h':'a'])"));
const y=fs.readFileSync('.github/workflows/apifootball.yml','utf8');assert.ok(y.includes('python3 tools/apifootball/hl_soccer.py afcache/hl.json out/af_soccer.json || true'));
const py=fs.readFileSync('tools/apifootball/hl_soccer.py','utf8');assert.ok(!/print\([^)]*K\b/.test(py),'never prints the key');assert.ok(py.includes('if calls >= 80'));
console.log('r1088 ok');
