// R1468 (형님 12/31 08:18 "만장일치 빼기"): the 🤝 만장일치 menu is hidden and its door opens 🏆 오늘의 BEST; voting, grading and record keep running
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const i=s.indexOf('const R1464={on:true}'),j=s.indexOf('/* R1126 (owner 12/11',i);assert.ok(i>0&&j>i);
for(const on of [true,false]){const gone=[];const c=vm.createContext({document:{querySelector:q=>({classList:{remove:x=>gone.push(x)}})},activeView:'marking',R1227C:{on:true},R1314C:{on:true},R1386C:{on:true},R1388C:{on:true},R1202:{on:true},r1205On:()=>true,applyView(){}});
let t=s.slice(i,j);assert.ok(t.includes('const R1468={on:true}'));if(!on)t=t.replace('const R1468={on:true}','const R1468={on:false}');vm.runInContext(t,c);vm.runInContext("setView('una')",c);assert.equal(c.activeView,on?'best3':'una');assert.equal(gone.includes('r1468'),!on);
for(const v of ['best3','perf','nhl','marking']){vm.runInContext('setView("'+v+'")',c);assert.equal(c.activeView,v);}}
assert.ok(s.includes('.r1468 #tabUna{display:none!important}')&&s.includes('reco r1468"'));
assert.ok(/const L=r903Build\(state\);state\.r903L=L/.test(s)&&/r1255Step\(state,Date\.now\(\)\)/.test(s),'voting and grading still run');console.log('r1468 ok');
