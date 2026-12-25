// R1319: 그래픽 중계 — the picture uses real positions only, home attacks right, and never breaks a card
const fs=require('fs'),path=require('path'),assert=require('assert');const s=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
const i=s.indexOf('/* R1319 ('),j=s.indexOf('function r804Card(g){');assert(i>0&&j>i);const c=s.slice(i,j);assert(!/[`\\]/.test(c)&&!c.includes('$'+'{'));
const F=new Function('e','$','r1318N','document','r804Render',c+';return {r1319Html,r1319Has,R1319,set:(a,b)=>{r1319L=[a,b];}}');
const M=F(x=>String(x??''),()=>1,x=>x,{},()=>0);M.set(1,'n');
const nba={id:'n',sp:'농구',lg:'NBA',live:true,gx:{k:'nba',s:[[25,0,0,1,2,1,0],[25,0,1,0,2,1,0]],m:[[10,2,0],[30,2,3],[50,4,3]],ft:[[0,0],[1,2]],nm:['A'],l:{id:'9',s:0,k:'덩크',ok:1,p:2,n:'A',q:1,c:'5:00',x:25,y:0}}};
let h=M.r1319Html(nba,'홈','원정');assert(h.includes('cx="887.5" cy="250"'),'home hoop on the right');assert(h.includes('animateMotion'),'new shot flies');assert(!M.r1319Html(nba,'홈','원정').includes('animateMotion'),'the same shot does not fly twice');
const soc={id:'n',sp:'축구',live:true,clock:"70'",gx:{k:'soc',nm:['A'],st:{},e:[['1',60,"1'",0,'S',90,50,0],['2',120,"2'",1,'G',95,50,0]]}};h=M.r1319Html(soc,'홈','원정');assert(h.includes('cx="929"')&&h.includes('골!'));
assert.strictEqual(M.r1319Html({id:'q',sp:'배구',live:false,fin:false},'a','b'),'');assert.strictEqual(M.r1319Html({id:'q',sp:'농구',live:true,gx:{k:'nba'}},'a','b'),'','bad data hides the picture only');
const py=fs.readFileSync(path.join(__dirname,'..','tools/live/live.py'),'utf8');for(const k of ['gx_nba(sm','gx_nhl(sm','gx_soc(','gx_flow(g)'])assert(py.includes(k));console.log('r1319 ok');
