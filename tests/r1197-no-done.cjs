// R1197 (owner 12/18 03:42 "배당분석에 끝난결과 삭제"): the ✅ 끝난 경기 결과 cards under the 배당분석 list are gone; the 📋 record box is untouched
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const flag=s.match(/const R1197=\{on:true\};/);assert(flag,'R1197 flag on');
const src=s.match(/function r1116Done\(st\)\{[\s\S]*?(?=\nfunction r1129Left)/)[0];
const now=Date.now();const d=new Date(now-3*3600e3+9*3600e3).toISOString();
const st={r1116:{list:[{d:d.slice(0,10),t:d.slice(11,16),sp:'축구',h:'H',a:'A',sc:'2:1',n:{fam:'MONEYLINE',pk:'승',o:1.8,st:'hit'}}]}};
const run=on=>new Function('R1197','document','r560N','e','st',src+';return r1116Done(st);')({on},{getElementById:()=>({value:'all'})},x=>x,x=>String(x),st);
assert.strictEqual(run(true),'','no finished-game cards when R1197 is on');
assert(run(false).includes('끝난 경기 결과'),'cards come back with R1197 off');
assert(s.includes("function r1116Rec(st)")&&s.includes("💰 후한 쪽 기록"),'record box still there');
console.log('r1197 ok');
