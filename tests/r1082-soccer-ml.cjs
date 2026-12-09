// R1082: soccer 일반승 needs 67% home / 70% away
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const R=s.match(/const R1082=\{[^;]*\};/)[0],W=s.match(/const R1025_WEAK=new Set\([^;]*\);/)[0],F=s.match(/function r1025Ok\(c\)\{[\s\S]*?catch\(_\)\{return true\}\}/)[0];
const R99=s.match(/const R1099=\{[^;]*\};/)[0];const ok=new Function(R+R99+W+'function r1082Multi(){return true;}'+F+';return r1025Ok;')();const x=(lg,f)=>({gmTs:'260145',sport:'축구',league:lg,marketFamily:f});
assert(!ok({x:x('EPL','MONEYLINE'),pick:'승',p:.66}));assert(!ok({x:x('MLS','MONEYLINE'),pick:'승',p:.68}),'R1099: 72%');assert(ok({x:x('MLS','MONEYLINE'),pick:'승',p:.73}));
assert(!ok({x:x('MLS','MONEYLINE'),pick:'패',p:.69}));assert(!ok({x:x('MLS','MONEYLINE'),pick:'패',p:.71}));assert(ok({x:x('MLS','MONEYLINE'),pick:'패',p:.72}));
assert(!ok({x:x('UCL','MONEYLINE'),pick:'승',p:.68}));assert(ok({x:x('MLS','TOTAL'),pick:'언더',p:.6}));
console.log('r1082 ok');
