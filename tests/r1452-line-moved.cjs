// R1452: a line moved after the analysis — the card keeps the analysis side on the new line, not an odds pick of another kind
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const i=s.indexOf('function r1278Fill('),j=s.indexOf('\n',i);let line=s.slice(i,j);let d=0,e=0;for(let k=s.indexOf('{',i);;k++){if(s[k]==='{')d++;else if(s[k]==='}'&&!--d){e=k+1;break;}}
const c=vm.createContext({});vm.runInContext(`var R1452={on:true},R1278={on:true},R1308={on:true},V=null,ST=null;function r1228Star(){return ST}function r1228Ex(){return {f:'MONEYLINE',l:'승',ln:null,lab:'애틀랜타 승',o:1.31}}function r1187Perf(){return V}function r1279P(m,z){return z.f==='MONEYLINE'?.65:.52}\n`+s.slice(i,e),c);
const J=x=>JSON.parse(vm.runInContext('JSON.stringify('+x+')',c));c.F={f:'TOTAL',l:'오버',ln:233.5,lab:'오버 233.5',o:1.76,k:'a'};c.m={ana:true};
vm.runInContext("V={pk:{f:'TOTAL',l:'오버',ln:231.5}}",c);assert.equal(J('r1278Fill(m,F)').lab,'오버 233.5');assert.ok(J('r1278Fill(m,F)').why.includes('기준점'));
vm.runInContext("V={pk:{f:'TOTAL',l:'언더',ln:231.5},lu:{ch:true,pk:{f:'TOTAL',l:'오버',ln:231.5}}}",c);assert.equal(J('r1278Fill(m,F)').lab,'오버 233.5','a line-up change counts');
vm.runInContext("V=null",c);assert.equal(J('r1278Fill(m,F)').lab,'애틀랜타 승','no analysis: as before');
vm.runInContext("V={pk:{f:'TOTAL',l:'오버',ln:233.5}};ST={f:'TOTAL',l:'오버',ln:233.5,lab:'오버 233.5 ⭐',o:1.76}",c);assert.equal(J('r1278Fill(m,F)').lab,'오버 233.5 ⭐');
vm.runInContext("ST=null;R1452.on=false",c);assert.equal(J('r1278Fill(m,F)').lab,'애틀랜타 승');console.log('r1452 ok');
