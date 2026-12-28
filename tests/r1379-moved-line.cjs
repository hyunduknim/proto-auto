// R1379: the ⭐ record follows a Betman line that moved
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const L=s.split('\n').filter(x=>x.startsWith('function r1161Apply('));assert.equal(L.length,2);assert.equal(L[0],L[1]);const f=new Function(L[0]+';return r1161Apply')();
const mk=[{f:'MONEYLINE',ln:null,ch:[{l:'승',o:1.68},{l:'패',o:1.89}]},{f:'HANDICAP',ln:-1.5,ch:[{l:'승',o:1.78},{l:'패',o:1.78}]},{f:'TOTAL',ln:222.5,ch:[{l:'언더',o:1.77},{l:'오버',o:1.79}]}],c=(ln,x)=>({f:'HANDICAP',ln,l:'패',p:.54,src:'perf',...x});
assert.equal(f(mk,c(-2.5),i=>i).ln,-1.5);assert.equal(f(mk,c(-1.5),i=>i).ln,-1.5);assert.equal(f(mk,c(-6.5),i=>i),null);assert.equal(f(mk,c(1.5),i=>i),null);
const so=JSON.parse(JSON.stringify(mk));so[0].ch.push({l:'무',o:3});assert.equal(f(so,c(-2.5),i=>i),null);console.log('r1379 ok');
