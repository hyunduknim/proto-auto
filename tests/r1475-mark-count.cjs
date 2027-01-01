// R1475 (owner 1/1 00:16): 위 숫자 = 🎯 목록 개수
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8'),f=n=>{const i=s.lastIndexOf('function '+n+'('),j=s.indexOf('}',i);return s.slice(i,s.indexOf('\n',i));};
const c=vm.createContext({});vm.runInContext('const R1239C={on:true};'+f('r554Manual')+'\n'+f('r1239Mk'),c);const t=o=>{c.O=o;return vm.runInContext('r1239Mk(O)',c);};
assert.equal(t({pick:'승',ana:true}),false);assert.equal(t({pick:'승',ana:false}),true);assert.equal(t({pick:'승',ana:true,manualOverride:true}),true);assert.equal(t({}),false);console.log('ok r1475');
