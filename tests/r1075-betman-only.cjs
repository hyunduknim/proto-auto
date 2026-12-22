// R1075: a chance from Betman's own prices alone counts 6%p lower
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
assert(/const R1075=\{pen:\.06\};/.test(s));assert(s.includes("const bp=src==='베트맨'?-R1075.pen:0;"));assert(s.includes("p=clamp(nb+lu+fp+bp+un+rv,.01,.99)"));
console.log('r1075 ok');
