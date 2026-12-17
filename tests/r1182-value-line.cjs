const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
const a=s.indexOf('const R1182={on:true};'),b=s.indexOf('/* R1174 (owner 12/16 11:27',a);const blk=s.slice(a,b);assert.ok(!blk.includes('`')&&!blk.includes('${'));
const M=[{f:'MONEYLINE',ln:null,ch:[{l:'승',o:1.80,pp:.57},{l:'패',o:2.0,pp:.43}]},{f:'TOTAL',ln:5.5,ch:[{l:'오버',o:1.5,pp:.62,lab:'오버 5.5'},{l:'언더',o:2.4,pp:.38,lab:'언더 5.5'}]}];
const f=new Function('r1077Mk','r983Esc','r560N',blk+';return r1182Line;')(()=>M,String,x=>x);
const h=f({home:'A',away:'B'});assert.ok(h.includes('A 승')&&h.includes('3% 후함')&&h.includes('1.75'),h);
const h2=new Function('r1077Mk','r983Esc','r560N',blk+';return r1182Line;')(()=>[{f:'MONEYLINE',ch:[{l:'승',o:1.5,pp:.6}]}],String,x=>x)({home:'A',away:'B'});assert.ok(h2.includes('10% 짬'));
console.log('r1182 ok');
