// R1202 (owner 12/18 22:12 "하나로 하자 그게 나을듯 기록도 한개만 나오게 배당분석은 삭제"): 배당분석 menu removed, only the ⭐ 경기분석 record shows.
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const page=s.indexOf('const INDEX=`'),end=s.indexOf('`',page+14);
const inPage=t=>{const i=s.indexOf(t);return i>page&&i<end;};
assert(inPage('const R1202={on:true};'),'page switch');
assert(inPage('<button id="tabExperiment" type="button" style="display:none">'),'menu hidden');
assert(inPage("if(v==='experiment'&&typeof R1202!=='undefined'&&R1202.on)v='ana';"),'old link goes to 경기분석');
assert(inPage("(R1202.on?'':'<button type=\"button\" class=\"a97Go\""),'jump button hidden');
assert(inPage("if(!R1202.on&&R9&&R9.aAll"),'second record line hidden');
assert(inPage('if(R1117.on)h+=r1117Rec(st);'),'⭐ record stays');
const seg=s.slice(s.indexOf('const R1202={on:true};')-900,s.indexOf('const R1202={on:true};')+30);assert(!/`|\$\{|\\/.test(seg),'no template-breaking characters');
console.log('r1202 ok');
