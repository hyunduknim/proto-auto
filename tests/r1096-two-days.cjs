const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(s.includes('const R1096={on:true};'));assert.ok(s.includes('(!R1096.on||!(o.t>r1096End()))'));assert.ok(s.includes('ms>(R1096.on?r1096End():now+36*3600e3)'));
const f=new Function(s.slice(s.indexOf('function r1096End('),s.indexOf('/* R1095 client — owner'))+';return r1096End;')();const e=f();const k=new Date(e+9*3600e3);assert.equal(k.getUTCHours(),new Date(Date.now()+9*3600e3).getUTCHours()>=18?5:23);assert.equal(k.getUTCMinutes(),59);
const today=new Date(Date.now()+9*3600e3).toISOString().slice(0,10),end=new Date(e+9*3600e3).toISOString().slice(0,10);/* R1215: today only; from 18:00 KST until 06:00 tomorrow */const kh=new Date(Date.now()+9*3600e3).getUTCHours();assert.equal(Math.floor((Date.parse(end)-Date.parse(today))/86400e3),kh>=18?1:0,'today rule');
console.log('r1096 ok');
