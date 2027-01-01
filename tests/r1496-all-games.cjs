// R1496: 경기분석 always lists every game; the 픽 있는 경기 button is gone.
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(require('path').join(__dirname,'..','자동마킹.js'),'utf8');
assert(!s.includes("'픽 있는 경기'"));assert(/r897Only='all'/.test(s));assert(!/r897Only='pick'/.test(s));console.log('r1496 ok');
