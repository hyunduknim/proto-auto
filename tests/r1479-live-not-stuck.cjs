// R1479 (owner 1/1 03:51): 실시간 중계가 굳지 않고, 멈춘 이유가 나온다
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const L=s.split('\n'),i=L.findIndex(x=>x.startsWith('const R1479='));assert(i>0);const seg=L.slice(i,i+4).join('\n');assert(!/[`\\]/.test(seg));
const c=vm.createContext({R1335:{max:{rv:270e3}},e:x=>x,r560N:x=>x,r1335Read:g=>({st:g.st||null})});vm.runInContext(seg+';var stop=r1479Stop,clk=r1479Clk',c);const n=Date.now();
assert(c.stop({live:true,st:{k:'rv',t:'비디오 판독',s:-1,at:n-190e3}}).includes('비디오 판독</b> · 3분째'));assert.equal(c.stop({live:false,st:{k:'rv',t:'x',s:-1,at:n}}),'');
assert(c.stop({live:true,gx:{k:'nba',ev:[['1','Shot',0,'',2,'7:00',n-130e3]]}}).includes('2분 전'));assert.equal(c.stop({live:true,gx:{k:'nba',ev:[['1','Shot',0,'',2,'7:00',n-20e3]]}}),'');
const g=(q,p)=>({live:true,q:2,clock:p,gx:{k:'nba',ev:[['1','x',0,'',q,'8:30',n]]}});assert.equal(c.clk(g(2,'8:43')),'8:30');assert.equal(c.clk(g(2,'8:20')),null);assert.equal(c.clk(g(1,'8:43')),null);
assert(s.includes("fetch('/api/live',{cache:'no-store',signal:ac0.signal})"));console.log('ok r1479');
