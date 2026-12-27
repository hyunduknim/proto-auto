const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(s.includes("return h+(R1228.on?r1228Box(m)+(typeof r1303Html==='function'?r1303Html(m):''):'')+r1219Top(m)+r1220Lu(m)+r1105Nhl(m)+(R1368.on?r1272Nhl(m):'')+(R1228.on&&!R1232.on?r1228Nhl(m):r1260Html(r1049Html(m),m,null))+(R1368.on?'':r1272Nhl(m))+r1219Bot(m)+'</article>';}"));
const b=s.slice(s.indexOf('function r1105Nhl('),s.indexOf('function r898Of('));assert.ok(!b.includes('`')&&!b.includes('${'));assert.ok(b.includes('(\\\\d+)%'),'regex escaped for the page template');
const f=new Function(b.replace(/\\\\/g,'\\')+';return r1105Nhl;')();
const h=f({_nhl:{rows:[["📊 시즌","뉴저지 23승8패(승점률 74%) · 디트로이트 10승16패3연장패(40%)"],["🥅 득실","뉴저지 경기당 4.10득 2.90실 · 디트로이트 2.52득 3.03실"],["🏟 홈·원정","뉴저지 홈 13승3패 · 디트로이트 원정 5승6패2연장패"],["📈 최근 10경기","뉴저지 8승2패, 8연승 · 디트로이트 3승7패, 4연패"]]}});
assert.ok(h.includes('승점률')&&h.includes('자세히')&&h.includes('8연승')&&h.includes('홈 13승3패'));console.log('r1105 ok');
