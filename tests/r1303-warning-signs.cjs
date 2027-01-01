// R1303 (owner 12/24 13:37): 🚨 이상한 낌새, 전 종목
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const cut=a=>s.slice(a,s.indexOf('return null;}\n',s.indexOf('function r1303Perf(',a))+14),a=s.indexOf('const R1303={on:true}'),b=s.indexOf('const R1303={on:true}',a+10);assert.ok(a>0&&b>a);assert.equal(cut(a),cut(b),'server and page use the same core');
const F=new Function(cut(a)+';return {r1303Flags,r1303Rec};')(),c=o=>F.r1303Flags(o).map(x=>x[0]).join('');
const v={rows:[['🏟 홈·원정','올랜도 홈 3승8패로 약함 · 샬럿 원정 2승9패로 더 약함'],['🚑 결장','반케로 결장']]};
const W=(n,o={})=>Array.from({length:5},(_,i)=>Object.assign({date:'2026-12-22',home:i%2===0,gf:1,ga:1,outcome:i<n?'승':'패'},o)),B={d:'2026-12-24',sp:'농구'};
assert.equal(c({...B,v,f:'MONEYLINE',l:'승',hm:W(3),am:W(4)}),'VH','올랜도 12/24 had two signs');
assert.equal(c({...B,v,f:'HANDICAP',l:'승',ln:3.5,hm:W(3),am:W(4)}),'','plus handicap already prices weakness');assert.equal(c({...B,v,f:'HANDICAP',l:'패',ln:3.5,hm:W(3),am:W(1)}),'VC');
assert.equal(c({v:{rows:[['🚑 결장','커리 미정']],pk:{f:'TOTAL',l:'오버'},lu:{ch:true,txt:'x',pk:{f:'TOTAL',l:'언더'}}},f:'TOTAL',l:'언더',pn:[.56,.53],od:[1.7,1.8]}),'QXPB');assert.equal(c({v:null,f:'MONEYLINE',l:'승',hm:[],am:[],pn:[.5,.51],od:[1.8,1.8]}),'');
assert.equal(c({...B,v:null,f:'MONEYLINE',l:'승',hm:W(3,{date:'2026-12-23'}),am:W(3)}),'T','back to back');assert.equal(c({...B,sp:'축구',v:null,f:'MONEYLINE',l:'승',hm:W(3),am:W(3),dr:3.0}),'D');
assert.equal(c({...B,sp:'축구',v:null,f:'TOTAL',ln:2.5,l:'언더',hm:W(3,{gf:2,ga:2}),am:W(3,{gf:2,ga:2})}),'G');assert.equal(c({...B,sp:'하키',hn:'탬파베이',an:'세인트루이스',v:{rows:[['🗓 일정','세인트루이스 21일 뒤 백투백 · 탬파베이 휴식']]},f:'MONEYLINE',l:'패'}),'T');
assert.equal(c({v:{rows:[['🚨 변수','주전 로테이션 가능'],['🎯 동기','감독 교체 뒤 첫 경기']]},f:'MONEYLINE',l:'승'}),'WM');
{const v={rows:[['🚨 변수','GS가 3-0으로 이기면 실패']],pk:{f:'HANDICAP',l:'승'}};assert.equal(c({v,f:'MONEYLINE',l:'패'}),'','the row of another pick is left out');assert.equal(c({v,f:'HANDICAP',ln:1.5,l:'승'}),'W');}
console.log('r1303 ok');
