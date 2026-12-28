// R1383: the chance comes back 12/30 08:00 KST, one source
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');const i=s.indexOf('const R1383='),j=s.indexOf('function r1279Html(');
let now=Date.parse('2026-12-30T07:59:00+09:00'),src='피나클';const D=class extends Date{static now(){return now;}};
const F=new Function('Date','r1279P','r1085Rows','r983Esc',s.slice(i,j)+';return {r1383Html,r1383Of};')(D,()=>.58,()=>({M:[{f:'TOTAL',ln:220.5,ch:[{l:'언더',f:.541,fsrc:src}]}]}),String);
const P={f:'TOTAL',ln:220.5,l:'언더'};assert.equal(F.r1383Html({},P),'');now+=60000;assert.ok(F.r1383Html({},P).includes('54%')&&F.r1383Html({},P).includes('피나클 배당 기준'));assert.ok(F.r1383Html({},P,1).includes('54%'));src='베트맨';assert.ok(F.r1383Html({},P).includes('베트맨 배당 기준'));assert.equal(F.r1383Of({},{f:'MONEYLINE',l:'승'}).t,'분석 기준');assert.equal(F.r1383Html({},{pass:1}),'');console.log('r1383 ok');
