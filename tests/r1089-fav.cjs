// R1089: 🎯 가장 유력 on every 경기분석 card (odds ignored; marking keeps 1.31)
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(s.includes("tm(m.away,A,'a')+'</div>'+(R1228.on?r1228Box(m)+(typeof r1303Html==='function'?r1303Html(m,1):'')+(typeof r1311Html==='function'?r1311Html(m):''):'')+r1089Fav(m)+(R1203.on?'':r1182Line(m))+(r1178Badge(m)||r1219Bet(m)||r1219Calm(m))+r1220Lu(m)+r1097Tip(m);"));
const blk=s.slice(s.indexOf('function r1089Fav('),s.indexOf('function r1068Card(m){'));assert.ok(!blk.includes('`')&&!blk.includes('${'));
const f=new Function('r1077Mk','r560N','e',blk.replace('const R1228={on:true};','const R1228={on:false};')+';return r1089Fav;');
const mk=ch=>()=>[{f:'MONEYLINE',ch}];const E=x=>String(x);
let h=f(mk([{l:'승',o:1.18,pp:.80,b:.78},{l:'패',o:4.2,pp:.20,b:.22}]),x=>x,E)({home:'뉴저지',away:'디트로이트'});
assert.ok(h.includes('확실한 쪽 있음')&&h.includes('뉴저지 승')&&h.includes('80%')&&h.includes('매우 유력')&&h.includes('1.31 미만'));
h=f(mk([{l:'승',o:2.6,pp:.36,b:.35},{l:'무',o:3.2,pp:.28,b:.29},{l:'패',o:2.5,pp:.36+.001,b:.36}]),x=>x,E)({home:'A',away:'B'});
assert.ok(h.includes('B 승')&&h.includes('안 질 확률 64%')&&h.includes('반반'));
console.log('r1089 ok');
// R1089b: 핸디캡 · 언오버 rows too
{const f2=new Function('r1077Mk','r560N','e',fs.readFileSync('자동마킹.js','utf8').slice(s.indexOf('function r1089Fav('),s.indexOf('function r1068Card(m){')).replace('const R1228={on:true};','const R1228={on:false};')+';return r1089Fav;');
const h=f2(()=>[{f:'MONEYLINE',no:1,ch:[{l:'승',o:1.2,pp:.8},{l:'패',o:4,pp:.2}]},{f:'HANDICAP',no:2,ln:'-5.5',ch:[{l:'승',o:1.9,pp:.45,lab:'A -5.5'},{l:'패',o:1.8,pp:.55,lab:'B +5.5'}]},{f:'TOTAL',no:3,ln:'210.5',ch:[{l:'언더',o:1.6,pp:.599,lab:'언더 210.5'},{l:'오버',o:2.2,pp:.401,lab:'오버 210.5'}]}],x=>x,String)({home:'A',away:'B'});
assert.ok(h.includes('B +5.5')&&h.includes('언더 210.5')&&h.includes('⭐ 언더 210.5'),'1.31+ 중 최고에 ⭐');assert.ok(/언더 210.5<\/b><strong class="g">60%<\/strong><em class="g">유력/.test(h),'60%는 유력');console.log('r1089b ok');}
