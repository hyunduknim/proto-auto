// R1110: card hit chance shows a big number + 10 dots instead of the 적중/낙첨 split bar; loose card info grouped in one box
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(s.includes('<style id="r1110">'));assert.ok(!s.includes('<div class="c5pb"><div class="bar">'));
const a=s.indexOf('is replaced by a big chance number'),b=s.indexOf('})()',a)+4,expr=s.slice(s.indexOf('(()=>{',a),b);assert.ok(!expr.includes('`')&&!expr.includes('${'));
const f=(m,ps,be)=>new Function('m','ps','be','e','R1179','return '+expr)(m,ps,be,String,{on:true});
let h=f({sport:'농구'},.55,1/1.75);assert.equal((h.match(/<i style/g)||[]).length,10);assert.ok(h.includes('55<small>%</small>'));assert.ok(h.includes('--f:50%'));assert.ok(!h.includes('본전')&&!h.includes('100번 중'));/* R1179: line removed */
h=f({sport:'농구'},null,null);assert.ok(h.includes('-'));
assert.ok(s.includes("(extra?'<div class=\"r1110I\">'+extra+'</div>':'')"));
console.log('r1110 ok');
