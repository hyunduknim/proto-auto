// R1252 (owner 12/22 06:37 "NBA추천픽에 21일 경기는 뭐지? 삭제해줘"): past-date ungraded NBA pick leaves 오늘, record kept
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const a=src.indexOf('/* R1205 (owner 12/18 22:31 "기준을 58부터 하자"): the 🏀'),b=src.indexOf('/* R912: 🏀 NBA추천',a);const seg=src.slice(a,b);
const now=Date.parse('2026-12-22T06:37:00+09:00');const p=vm.createContext({console});vm.runInContext('Date.now=()=>'+now+';'+seg,p);
const row=(date,st)=>({date,time:'09:00',home:'H'+date,away:'A',fam:'MONEYLINE',pick:'승',odds:1.4,p:.6,st});
const h=vm.runInContext('r1205Html',p)({r1205:{sum:{n:1,hit:1,miss:0,void:0,pl:.4},list:[row('2026-12-22',null),row('2026-12-21',null),row('2026-12-20','hit')],next:[],pass:0}});
const today=h.slice(h.indexOf('📅'),h.indexOf('📋'));
assert.ok(today.includes('H2026-12-22'),'today stays');assert.ok(!h.includes('H2026-12-21'),'ungraded 21일 gone from screen');assert.ok(h.slice(h.indexOf('📋')).includes('H2026-12-20'),'graded past in 지난');
console.log('r1252 ok');
