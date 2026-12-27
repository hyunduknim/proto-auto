const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
assert.ok(s.includes('const R1369={on:true};'));assert.equal(s.split("if(typeof R1369!=='undefined'&&R1369.on&&R1228.on)return '';").length,3);console.log('r1369 ok');
