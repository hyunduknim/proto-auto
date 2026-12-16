// R1177: 💡 경기 전 팁 shows a game only from 1 hour before its start; later games give a 'next tip' line
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
const a=s.indexOf('const R1177={on:true'),b=s.indexOf('/* R1097 (owner 12/9 22:23');const blk=s.slice(a,b);assert.ok(!blk.includes('`')&&!blk.includes('${'));
const now=Date.now(),kst=t=>{const d=new Date(t+9*3600e3);return [d.toISOString().slice(0,10),d.toISOString().slice(11,16)];};
const g=(h,a,t)=>{const [d,tm]=kst(t);return {home:h,away:a,date:d,time:tm,sport:'농구',league:'KBL'};};
const ms=[g('A','B',now+30*60000),g('C','D',now+3*3600e3),g('E','F',now+5*3600e3)];
const f=new Function('state','r983Esc','r560N','r1077Mk',blk+';return r1095Html;');
const mk=()=>[{f:'MONEYLINE',ch:[{l:'승',o:1.5,b:.6,pp:.62},{l:'패',o:2.4,b:.4,pp:.38}]}];
const h=f({markingGames:ms,r1095:{}},String,x=>x,mk)();
assert.ok(h.includes('A vs B'),h);assert.ok(!h.includes('<b>C vs D</b>'));assert.ok(h.includes('다음 팁: C vs D')&&h.includes('대기 중 2경기'));
const h2=f({markingGames:ms.slice(1),r1095:{}},String,x=>x,mk)();assert.ok(h2.includes('1시간 전에 공개')&&h2.includes('다음 팁: C vs D')&&!h2.includes('r1095C'));
console.log('r1177 ok');
