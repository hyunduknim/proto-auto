// R1492: an old soccer limit no longer takes the mark off Claude's own analysis pick.
const fs=require('fs'),assert=require('assert');const src=fs.readFileSync(require('path').join(__dirname,'..','자동마킹.js'),'utf8');
const a=src.indexOf('const R1492={on:true}'),b=src.indexOf('function r806Freeze(state){',a);
const mk=(c,T)=>new Function('R1401','gameTimeMs','r1351Pk','r1351Is',src.slice(a,b)+';return r1492Own;')({on:true,from:100},()=>T,()=>c&&{c},(c,f,l,ln)=>c.f===f&&c.l===l&&c.ln===ln);
const k={marketFamily:'TOTAL',line:3.5},c={f:'TOTAL',l:'언더',ln:3.5};
assert.strictEqual(mk(c,200)({},[{}],k,'언더'),true);assert.strictEqual(mk(c,200)({},[{}],k,'오버'),false);assert.strictEqual(mk(null,200)({},[{}],k,'언더'),false);assert.strictEqual(mk(c,50)({},[{}],k,'언더'),false);
const i=src.indexOf('r1492Own(state,ms,keep,z.f.finalPick))continue;'),j=src.indexOf('r1005Bad({x:keep',i);assert(i>0&&j>i&&j-i<300);console.log('r1492 ok');
