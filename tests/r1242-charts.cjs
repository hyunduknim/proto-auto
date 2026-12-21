const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
assert.ok(s.includes('const R1242={on:true}')&&s.includes('const R1243={on:true}')&&s.includes('const R1244={on:true}'));
assert.ok(s.includes("'📉 내려감 · 우위'")&&s.includes("'📈 올라감 · 약함'")&&!s.includes('돈 몰림\']'));
const i=s.indexOf('/* R1242 (owner'),j=s.indexOf('function r1160Note(',i);assert.ok(!s.slice(i,j).includes('\\'),'no backslashes in template code');console.log('r1242 ok');
