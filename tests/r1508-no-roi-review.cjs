// R1508 (owner 1/2 19:48): no 수익률 and no 복기 on any screen; records and the corrections they give keep running
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8'),css=fs.readFileSync(__dirname+'/../tools/design/lux.css','utf8');
const i=s.indexOf('const R1508={on:true}'),j=s.indexOf('/* R1126 (owner 12/11',i),a=s.lastIndexOf('const R1464={on:true}',i);assert.ok(i>0&&j>i&&a>0);
for(const on of [true,false]){const gone=[],c=vm.createContext({document:{querySelector:q=>({classList:{remove:x=>gone.push(x)}})},activeView:'marking',R1227C:{on:true},R1314C:{on:true},R1386C:{on:true},R1388C:{on:true},R1202:{on:true},r1205On:()=>true,applyView(){}});
vm.runInContext(s.slice(a,j).replace('const R1508={on:true}','const R1508={on:'+on+'}'),c);vm.runInContext("setView('review')",c);assert.equal(c.activeView,on?'past':'review');assert.equal(gone.includes('r1508'),!on);
assert.equal(vm.runInContext("r1508T('새 계산: 피나클 58% · 복기 반영 -6.5%p · 축구 언더 보정 -2%p · 기대수익률 -3.1%')",c),on?'새 계산: 피나클 58% · 축구 언더 보정 -2%p':'새 계산: 피나클 58% · 복기 반영 -6.5%p · 축구 언더 보정 -2%p · 기대수익률 -3.1%');}
assert.ok(s.includes('<div class="navCard r980 r1508">')&&s.includes('.r1508 #tabReview{display:none!important}')&&css.includes('.navCard.r980.r1508 .r980Sec .r980G button#tabNhl{grid-column:span 2!important}'));
/* every line of the page that writes 수익률 or opens a 복기 text asks the switch (the 복기 screen itself is closed) */
const p=s.slice(s.indexOf('<div class="navCard r980 r1508">'),s.indexOf('function render(s){r1181Day'));
for(const l of p.replace(/\/\*[\s\S]*?\*\//g,'').split('\n'))if(/수익률 '\+|>수익률<|수익률 = /.test(l)&&!/R1508/.test(l)&&!/r667Roi|^g\+=|class="r667Svg"/.test(l))assert.fail(l.slice(0,300));
for(const f of ['function r577Why(m){if(R1508.on||','function r1360Box(X){if(R1508.on)return','if(R1508.on||!x||(!x.rec.n&&!x.all.n))'])assert.ok(p.includes(f)||s.includes(f),f);
assert.ok(/function r971Learn\(state\)/.test(s)&&/function r971Adj\(L,m,pk\)/.test(s),'the corrections still run');console.log('r1508 ok');
