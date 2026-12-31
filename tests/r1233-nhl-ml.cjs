const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(s.includes('const R1233={on:true};'));assert.ok(s.includes("c.side==='a'&&!R1233.on)return false"));
const a=s.indexOf('/* R1233: seed the best'),b=s.indexOf('\n',s.indexOf('out.push({eid:ev.id,t:best.g.t',a));
globalThis.r1470X=()=>({});globalThis.u53=false; // R1453: the bars before 12/31
const r1367P=(s,g,c)=>Number(c.p);const run=(...z)=>run0(r1367P,null,...z);const run0=new Function('r1367P','state','R1286','R1233','R1180','R1211','R841','R841KR','all','cap','out','seen','cnt','kd','pl',s.slice(a,b)+';return out;');
const g=(id,C)=>({g:{ev:{id,home_team:'H'+id,away_team:'A'+id},t:id},c:C});
const all=[g(1,{fam:'TOTAL',pick:'언더 7.5',p:.72}),g(2,{fam:'TOTAL',pick:'오버 5',p:.715}),g(3,{fam:'MONEYLINE',side:'a',pick:'원정승',p:.66}),g(4,{fam:'TOTAL',pick:'언더 7',p:.70}),g(5,{fam:'HANDICAP',side:'a',line:1.5,p:.69}),g(6,{fam:'MONEYLINE',side:'h',pick:'홈승',p:.64})];
const kd=c=>c.fam==='TOTAL'?(String(c.pick).includes('오버')?'O':'U'):c.fam;
const out=run({on:false},{on:true},{minP:.65},{pen:.05},{plusMax:2},{},all,4,[],new Set(),{},kd,0);
assert.equal(out.length,4);assert.ok(out.some(x=>x.fam==='MONEYLINE'&&x.side==='a'));assert.ok(!out.some(x=>x.p===.64));
const out2=run({on:false},{on:false},{minP:.65},{pen:.05},{plusMax:2},{},all,3,[],new Set(),{},kd,0);assert.ok(!out2.some(x=>x.fam==='MONEYLINE'));const out4=run({on:false},{on:true},{minP:.65},{pen:.05},{plusMax:2},{},all,3,[],new Set(),{},kd,0);assert.ok(out4.some(x=>x.fam==='MONEYLINE'));
const out3=run({on:false},{on:true},{minP:.65},{pen:.05},{plusMax:2},{},all.filter(x=>x.c.fam!=='MONEYLINE'||x.c.p<.65),4,[],new Set(),{},kd,0);assert.ok(!out3.some(x=>x.fam==='MONEYLINE'));
const out5=run({on:true},{on:true},{minP:.65},{pen:.05},{plusMax:2},{},all.filter(x=>x.c.fam!=='MONEYLINE'),3,[],new Set(),{},kd,0);assert.equal(out5.length,3);assert.ok(!out5.some(x=>x.fam==='MONEYLINE'));console.log('r1233 ok',out.map(x=>x.fam+':'+x.p).join(' '));
