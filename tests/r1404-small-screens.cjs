// R1404 지난 조합 after midnight · R1405 수동 vs 자동 비교 off · R1406 시험 중 성적 above the menus (owner 12/29 18:37)
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const fn=n=>{const i=src.indexOf('function '+n+'(');assert.ok(i>0,n);let d=0,j=src.indexOf('{',i);for(let k=j;;k++){if(src[k]==='{')d++;else if(src[k]==='}'&&!--d)return src.slice(i,k+1);}};
const c=vm.createContext({console,Date,Math,JSON});vm.runInContext("var R1404={on:true},R1405={on:true},R1406={on:true};function r1457Off(){return false}function r1383On(){return true}function r1382Html(){return '<div>games</div>'}"+['r1404Day','r1404Ok','r1406Html','r1406Render'].map(fn).join('\n'),c);
c.T=s=>Date.parse(s+'+09:00');const J=x=>JSON.parse(vm.runInContext('JSON.stringify('+x+')',c));
assert.equal(J("r1404Ok({day:'2026-12-29'},T('2026-12-29T23:59:00'))"),true);assert.equal(J("r1404Ok({day:'2026-12-29'},T('2026-12-30T00:01:00'))"),false,'gone after midnight');
assert.equal(J("r1404Ok({day:'2026-12-30'},T('2026-12-30T08:00:00'))"),true,"last night's combo stays on its own day");
assert.equal(J("r1404Ok({legs:[{date:'2026-12-28'},{date:'2026-12-29'}]},T('2026-12-29T12:00:00'))"),true,'own combo: the last game decides');assert.equal(J("r1404Ok({legs:[{date:'2026-12-28'}]},T('2026-12-29T12:00:00'))"),false);
assert.equal(J("(R1404.on=false,r1404Ok({day:'2026-01-01'}))"),true);
const p=fn('r1314Html');assert.ok(p.includes("rec(old)")&&p.includes("rec(mo)"),'totals still count every one');assert.ok(p.includes('old.concat(mo).filter(c=>r1404Ok(c))'));
const h=J("r1406Html({me:[4,3],now:[10,6],vp:[0,0],up:[1,2]})");assert.ok(h.includes('4번 중 3번')&&h.includes('75%')&&h.includes('60%')&&h.includes('아직 없음')&&h.includes('오늘 2경기 대기'),h);
c.el={innerHTML:'',querySelector:()=>null};c.document={getElementById:()=>c.el};J("(r1406Render({r1382:{me:[0,0],now:[0,0],up:[]}}),1)");assert.ok(c.el.innerHTML.includes('games'));J("(R1406.on=false,r1406Render({r1382:{}}),1)");assert.equal(c.el.innerHTML,'');
assert.ok(src.indexOf('id="r1406Box"')<src.indexOf('<div class="viewTabs r554Tabs">')&&src.indexOf('id="r1370Top"')<src.indexOf('id="r1406Box"'),'right above the menus');
assert.ok(src.includes("R1405.on?null:st&&st.r554ManualCompare"));
console.log('r1404 ok');
