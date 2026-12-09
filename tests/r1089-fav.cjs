// R1089: 🎯 가장 유력 on every 경기분석 card (odds ignored; marking keeps 1.31)
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(s.includes("tm(m.away,A,'a')+'</div>'+r1089Fav(m);"));
const blk=s.slice(s.indexOf('function r1089Fav('),s.indexOf('function r1068Card(m){'));assert.ok(!blk.includes('`')&&!blk.includes('${'));
const f=new Function('r1077Mk','r560N','e',blk+';return r1089Fav;');
const mk=ch=>()=>[{f:'MONEYLINE',ch}];const E=x=>String(x);
let h=f(mk([{l:'승',o:1.18,pp:.80,b:.78},{l:'패',o:4.2,pp:.20,b:.22}]),x=>x,E)({home:'뉴저지',away:'디트로이트'});
assert.ok(h.includes('뉴저지 승')&&h.includes('80%')&&h.includes('매우 유력')&&h.includes('1.31 미만'));
h=f(mk([{l:'승',o:2.6,pp:.36,b:.35},{l:'무',o:3.2,pp:.28,b:.29},{l:'패',o:2.5,pp:.36+.001,b:.36}]),x=>x,E)({home:'A',away:'B'});
assert.ok(h.includes('B 승')&&h.includes('안 질 확률 64%')&&h.includes('반반'));
console.log('r1089 ok');
