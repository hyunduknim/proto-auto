// R1181: one 결장 line per NBA team in the 🚑 결장·라인업 tab (NBA 공식 first, ESPN fills in) + R1181b today-only list (display only).
const fs=require('fs'),path=require('path'),assert=require('assert');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
const i=src.indexOf('const INDEX=`')+12;let j=i+1;for(;j<src.length;j++){const c=src[j];if(c==='\\'){j++;continue;}if(c==='`')break;}
const js=eval(src.slice(i,j+1)).match(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/)[1];
const fn=n=>{const a=js.indexOf('function '+n+'(');assert(a>=0,n);let d=0,k=js.indexOf('{',a);for(;k<js.length;k++){if(js[k]==='{')d++;else if(js[k]==='}'){d--;if(!d)break;}}return js.slice(a,k+1);};
const f=new Function(fn('r1173Esc')+fn('r1181N')+fn('r1181Inj')+'const R1181b={on:true};let R1181D="";'+fn('r1181Today')+fn('r1181Key')+fn('r1181Ok')+fn('r1181Day')+';return {r1181Inj,r1181Day,r1181Today,r1181Ok,R1181b};')();
const F={rep:'12/16 22:30',hin:true,ain:true,h:{o:['Cade Cunningham','Javonte Green','Paul Reed'],d:[],q:['Jalen Duren'],ns:false},a:{o:[],d:[],q:[],ns:true}};
const x={keyOut:['Cade Cunningham'],keyQ:[],out:['Paul Reed','Cade Cunningham','Taurean Prince']};
const t=f.r1181Inj(x,F,'h');
assert(/^결장 ⛔Cade Cunningham, Javonte Green, Paul Reed, Taurean Prince \(ESPN\) · 불투명 Jalen Duren <small>\(NBA 공식 12\/16 22:30\)<\/small>$/.test(t),t);
assert.strictEqual((t.match(/Cade/g)||[]).length,1,'no duplicates');
// 공식 not submitted → ESPN line + note
const t2=f.r1181Inj({keyOut:[],keyQ:[],out:["Nae'Qwan Tomlin"]},F,'a');assert(/^결장 Nae&#39;Qwan Tomlin|^결장 Nae'Qwan Tomlin/.test(t2)&&/아직 제출 전/.test(t2),t2);
// no ESPN, 공식 ready
assert(/^결장 Bronny James · 불투명 Luka Doncic/.test(f.r1181Inj(null,{rep:'r',hin:true,ain:true,h:{o:['Bronny James'],d:[],q:['Luka Doncic'],ns:false}},'h')));
assert.strictEqual(f.r1181Inj(null,null,'h'),'결장 정보 없음');
// suffix / accent matching
assert.strictEqual(f.r1181Inj({keyOut:[],keyQ:['Terrence Shannon Jr.'],out:[]},{hin:true,ain:true,h:{o:[],d:[],q:['Terrence Shannon Jr'],ns:false}},'h'),'불투명 ❓Terrence Shannon Jr <small>(NBA 공식)</small>');
// today-only list
const d=f.r1181Today(),tm=new Date(Date.parse(d+'T12:00:00Z')+86400e3).toISOString().slice(0,10);
const s={markingGames:[{date:d},{date:tm},{date:'2020-01-01'},{}]};f.r1181Day(s);
assert.deepStrictEqual(s.markingGames.map(m=>m.date),[d,'2020-01-01',undefined]);assert.strictEqual(s.r1181All.length,4);
f.r1181Day(s);assert.strictEqual(s.markingGames.length,3,'idempotent');
// R1181d: tomorrow before 06:00 shows from 18:00 KST
const RN=Date.now;const at=h=>{Date.now=()=>Date.parse('2026-12-17T'+String(h).padStart(2,'0')+':30:00+09:00');};
const g=[{date:'2026-12-17',time:'19:00'},{date:'2026-12-18',time:'00:30'},{date:'2026-12-18',time:'05:00:00'},{date:'2026-12-18',time:'09:00'},{date:'2026-12-19',time:'01:00'},{date:'2026-12-18'}];
at(17);assert.deepStrictEqual(g.filter(f.r1181Ok).length,1,'17h only today');
at(18);assert.deepStrictEqual(g.filter(f.r1181Ok).map(x=>x.time),['19:00','00:30','05:00:00'],'18h adds early tomorrow');
at(23);assert.strictEqual(g.filter(f.r1181Ok).length,3);
Date.now=RN;
// marking code never reads R1181
assert(!/r1181/i.test(src.slice(src.indexOf('function r644Apply('),src.indexOf('function r644Apply(')+4000)));
console.log('r1181 ok');
