// R1498: the line-up popup shows the game and its final pick, no favoured team.
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(require('path').join(__dirname,'..','자동마킹.js'),'utf8');
const a=s.indexOf('const R1498={on:true}'),seg=s.slice(a,s.indexOf('function r1462Seen(',a))+s.slice(s.indexOf('function r1462Pick(r){'),s.indexOf('function r1462Close(){'));assert(a>0);
const P=new Function('r983Esc','r560N','r1278Fill','r1228Final','r1420Tgt','r1400W','r1420U',seg+';return {row:r1462Row,key:r1462Key};')(String,x=>x,(m,f)=>f,()=>({lab:'미들즈브러 승',o:1.5}),()=>({k:'M',s:'h'}),x=>x,()=>'골');
const r={m:{date:'2027-01-02',time:'00:00',home:'미들즈브러',away:'프레스턴'},s:'a',why:'누가 빠졌습니다',k:'선발 명단',at:'23:23'};const h=P.row(r);
assert(h.includes('최종 픽 <b>미들즈브러 승</b>')&&h.includes('1.50배'));assert(!/유리|빠졌습니다|<i>/.test(h));assert.strictEqual(P.key(r),P.key({...r,s:'h'}),'a closed game stays closed');console.log('r1498 ok');
