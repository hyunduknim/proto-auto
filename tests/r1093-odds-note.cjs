// R1093: 배당분석 written expert note, no 배당 한눈에 table
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(s.includes('const R1093={on:true};'));assert.ok(s.includes('if(R1093.on)h+=r1093Note(m,M,P);'));assert.ok(s.includes("if(!R1093.on){h+='<div class=\"r1086T\" style=\"margin-top:12px\">📋 배당 한눈에</div>';"));
const blk=s.slice(s.indexOf('function r1093Note('),s.indexOf('function r1086Odds(m){'));assert.ok(!blk.includes('`')&&!blk.includes('${'));
console.log('r1093 ok');
