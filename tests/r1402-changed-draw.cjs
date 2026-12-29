// R1402·R1403 (형님 12/29 18:37 "바뀐추천 있을경우 상단팝업 … 위에 표시", "핸디캡 무승부 일반 무승부 30프로 이상일경우 눈에띄게")
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const i=s.indexOf('const R1402={on:true}'),j=s.indexOf('function r1370Top(){');let now=Date.parse('2026-12-29T18:42:00+09:00');class D extends Date{constructor(...a){a.length?super(...a):super(now);}static now(){return now;}}
const mem={};const X={ch:[{d:'2026-12-29',t:'19:00',h:'A',a:'B',od:{f:'TOTAL',ln:158.5,l:'언더'},nw:{f:'TOTAL',ln:157.5,l:'오버'},at:now-6e5,why:'이유'}]};const st={r771Draws:[{gmTs:'1',no:7,p:.312}]};
const F=new Function('Date','r1370X','r560N','r1370Lb','r983Esc','r1251Hm','localStorage','window','state','r1085Rows','document','r1181Ok','r1307Of','r1370Top',s.slice(i,j)+';return {r1402Of,r1402New,r1402Close,r1402Mark,r1403Of,r1403Html,r1402Row};')(D,()=>X,x=>x,q=>q.l+' '+q.ln,String,t=>'18:32',{getItem:k=>mem[k]||null,setItem:(k,v)=>{mem[k]=v;}},{},st,m=>({M:m.M}),{getElementById:()=>null,createElement:()=>({setAttribute(){},style:{},remove(){}}),body:{appendChild(){}}},()=>true,()=>null,()=>{});
const m={date:'2026-12-29',time:'19:00',home:'A',away:'B',sport:'농구'};
assert.equal(F.r1402New().length,1);assert.ok(/언더 158.5.*오버 157.5/s.test(F.r1402Mark(m))&&F.r1402Mark(m).includes('이유'));
F.r1402Close();assert.equal(F.r1402New().length,0,'closed once → not again for the same change');assert.ok(F.r1402Mark(m),'the card keeps the line');
X.ch[0].nw={f:'TOTAL',ln:157.5,l:'언더'};assert.equal(F.r1402New().length,1,'a new change opens it again');
now=Date.parse('2026-12-29T19:01:00+09:00');assert.equal(F.r1402New().length,0,'started');assert.equal(F.r1402Mark(m),'');
const g=(ml,hc)=>({gmTs:'1',sport:'축구',home:'번리',away:'링컨',M:[{f:'MONEYLINE',no:6,ln:null,ch:[{l:'승',f:.4,o:2},{l:'무',f:ml,o:3.3}]},{f:'HANDICAP',no:hc?7:8,ln:-1,ch:[{l:'무',f:.24,o:3.7}]}]});
assert.deepEqual(F.r1403Of(g(.294)).length,0);assert.equal(F.r1403Of(g(.296))[0].v,30);const z=F.r1403Of(g(.2,1));assert.equal(z[0].t,'핸디캡 무승부');assert.equal(z[0].v,31);assert.ok(z[0].x.includes('번리 딱 1골'));assert.equal(F.r1403Html({...g(.4),sport:'농구'}),'');
console.log('r1402 ok');
