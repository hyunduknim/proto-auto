const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
const a=s.indexOf('const R1180={on:true'),b=s.indexOf('\n',s.indexOf('function r1180Ok',a));const ok=new Function(s.slice(a,b)+';return r1180Ok;')();
assert.equal(ok({fam:'TOTAL',side:null,p:.66}),true);assert.equal(ok({fam:'TOTAL',side:null,p:.62}),false);
assert.equal(ok({fam:'HANDICAP',side:'h',p:.70}),false);assert.equal(ok({fam:'HANDICAP',side:'a',p:.66}),true);
assert.equal(ok({fam:'MONEYLINE',side:'a',p:.72}),false);assert.equal(ok({fam:'MONEYLINE',side:'a',p:.64}),false);assert.equal(ok({fam:'MONEYLINE',side:'h',p:.65}),false);assert.equal(ok({fam:'MONEYLINE',side:'h',p:.6}),false);
assert.ok(s.includes('/* R1047c: at most 2 오버 a day (off with R1211) */&&r1180Ok(c))'));console.log('r1180 ok');
