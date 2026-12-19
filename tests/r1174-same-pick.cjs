// R1174: 🎯 확실한 쪽 box stars the same pick as the Claude-sourced ⭐ 경기력 추천픽
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
const i=s.lastIndexOf('const R1174={on:true};'),j=s.indexOf('function r1068Card(m){',i);const blk=s.slice(i,j);assert.ok(!blk.includes('`')&&!blk.includes('${'));
const k=s.lastIndexOf('function r1161Src(');const src=s.slice(k,s.indexOf('\n',k));
const M=[{no:1,f:'MONEYLINE',ln:null,ch:[{l:'승',o:1.30,b:.72},{l:'패',o:3.2,b:.28}]},{no:2,f:'HANDICAP',ln:-5.5,ch:[{l:'승',o:1.76,b:.50,lab:'우리 -5.5 승'},{l:'패',o:1.76,b:.50,lab:'신한 +5.5 승'}]},{no:3,f:'TOTAL',ln:129.5,ch:[{l:'오버',o:1.73,b:.51,lab:'오버 129.5'},{l:'언더',o:1.8,b:.49,lab:'언더 129.5'}]}];
const st={r662:{posts:[]},r1049:{'260148|우리|신한':{d:'2026-12-16',pk:{f:'HANDICAP',ln:-5.5,l:'패',p:.56,s:'약'},fit:'신한 +5.5'}}};
const f=new Function('r1077Mk','r560N','e','state','R1161',src+';'+blk.replace('const R1228={on:true};','const R1228={on:false};')+';return r1089Fav;');
const h=f(()=>M,x=>x,x=>String(x),st,{on:true,from:0})({gmTs:'260148',home:'우리',away:'신한',date:'2026-12-16'});
assert.ok(h.includes('⭐ 신한 +5.5 승'),h);assert.ok(!h.includes('⭐ 오버'));assert.ok(h.includes('⭐ = 경기력 추천픽'));
const h2=f(()=>M,x=>x,x=>String(x),{r662:{posts:[]},r1049:{}},{on:true,from:0})({gmTs:'260148',home:'우리',away:'신한',date:'2026-12-16'});
assert.ok(h2.includes('⭐ 오버 129.5')&&h2.includes('1.31 이상 중 가장 유력한 선택'));
assert.ok(h.includes('클로드 분석 · 확신 낮음')&&h.includes('퍼센트는 배당 참고')&&h.indexOf('신한 +5.5')<h.indexOf('오버 129.5'));assert.ok(h2.includes('확실한 쪽'));
console.log('r1174 ok');
