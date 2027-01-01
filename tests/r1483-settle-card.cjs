// R1483 (owner 1/1 04:42): 정산확인 — 수동 변경 없음, 적용픽 크게, 적중확률은 카드와 같게
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const i=s.indexOf('function r1483Pub('),c=vm.createContext({});vm.runInContext(s.slice(i,s.indexOf('\n',i)),c);
assert.deepEqual(JSON.parse(vm.runInContext("JSON.stringify(r1483Pub({r1401:{d:{'270001|A|B':{sg:'717|언더',p:.585,t:1},'270001|C|D':{sg:'1|승',p:null}}}}))",c)),{'270001|717|언더':.585});
const j=s.indexOf('const R1483={on:true};'),k=s.indexOf('function showPastManualEditor',j);assert(j>0&&k>j);const d=vm.createContext({state:{manualPickCatalog:[{}]},expKey:()=>'x',e:x=>x,r560N:x=>x,pastResultPickLabel:()=>'가 +8.5 플핸'});vm.runInContext(s.slice(j,k),d);
assert.equal(vm.runInContext('manualPastEditButton({})',d),'');const t=o=>{d.O=o;return vm.runInContext('r1483Pk(O)',d);};
assert(t({marketFamily:'TOTAL',line:209.5,pick:'언더',odds:1.84}).includes('<b>언더 209.5</b><em>1.84배'));assert(t({marketFamily:'MONEYLINE',pick:'패',home:'가',away:'나',odds:1.4}).includes('<b>나 승</b>'));assert(t({marketFamily:'HANDICAP',pick:'승',line:8.5}).includes('플핸'));console.log('ok r1483');
