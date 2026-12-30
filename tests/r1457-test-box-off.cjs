// R1457 (형님 12/30 20:07 "시험중성적 빼자"): the 시험 중 성적 box is off every screen, its data is kept
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
const fn=n=>{const i=src.indexOf('function '+n+'(');assert.ok(i>=0,n);const e=src.indexOf('\nfunction ',i+5),f=src.indexOf('\n/*',i+5),g=src.indexOf('\nconst ',i+5);return src.slice(i,Math.min(...[e,f,g].filter(x=>x>0)));};
assert.ok(src.includes('const R1457={on:true};'));
const el={},w=vm.createContext({document:{getElementById:k=>el[k]=el[k]||{innerHTML:'old',querySelector:()=>null}}});
vm.runInContext("var R1457={on:true},R1406={on:true},R1386C={on:true},R1456={on:true},state={r1382:{me:[11,7],now:[33,16],up:[],list:[]}};function r1457Off(){return R1457.on}function r1383On(){return true}function r983Esc(x){return String(x)}function r1406Html(){return 'SUM'}function r1456Html(){return 'LIST'}"+[fn('r1382Html'),fn('r1406Render'),fn('r1386Past')].join('\n'),w);
vm.runInContext('r1406Render(state);r1386Past(state)',w);
assert.equal(el.r1406Box.innerHTML,'');assert.equal(el.r1382Past.innerHTML,'','not back under 정산확인');assert.equal(vm.runInContext('r1382Html()',w),'');
vm.runInContext('R1457.on=false;r1406Render(state)',w);assert.ok(el.r1406Box.innerHTML.includes('SUMLIST'),'the switch brings it back');
// counting and published data untouched
assert.ok(/function r1382Step\(state,now=Date\.now\(\)\)\{if\(!R1382\.on\)return;/.test(src)&&/function r1382Pub\(state\)\{const B=state\.r1382;if\(!R1382\.on/.test(src));
console.log('r1457 ok');
