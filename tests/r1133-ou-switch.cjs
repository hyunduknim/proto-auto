// R1133: 🔁 언오버 전환 tab in 오늘의 BEST
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
const blk=s.slice(s.indexOf('function r1113Plus('),s.indexOf('function r1108Head(m){'));assert.ok(blk.includes('function r1133Ou(')&&!blk.includes('`')&&!blk.includes('${')&&!blk.includes('\\'));
assert.ok(s.includes("['hc','🔁 핸디 전환'],['ou','🔁 언오버 전환'],['calc',"));assert.ok(s.includes("else if(r1108Tab==='ou'){const C=r1133Ou();"));
const mk=(f,ln,ch)=>{const x={f,ln,no:f+ln,ch:[]};x.ch=ch.map(c=>({...c,x,fsrc:c.fsrc||'피나클'}));return x;};
const G={};
// A: soccer fav 1.25 at 78% · 오버 2.5 1.45 at 63% (pick) · 오버 3.5 2.1 at 40% (too low chance)
G.A={m:{sport:'축구',home:'H1',away:'A1',gmTs:'1'},M:[mk('MONEYLINE',null,[{l:'승',lab:'H1 승',o:1.25,f:.78},{l:'무',lab:'무',o:5,f:.14},{l:'패',lab:'A1 승',o:9,f:.08}]),mk('TOTAL','2.5',[{l:'언더',lab:'언더 2.5',o:2.4,f:.37},{l:'오버',lab:'오버 2.5',o:1.45,f:.63}]),mk('TOTAL','3.5',[{l:'언더',lab:'언더 3.5',o:1.5,f:.6},{l:'오버',lab:'오버 3.5',o:2.1,f:.4}])]};
// B: fav 1.6 → not a strong-fav game
G.B={m:{sport:'농구',home:'H2',away:'A2',gmTs:'2'},M:[mk('MONEYLINE',null,[{l:'승',lab:'H2 승',o:1.6,f:.62},{l:'패',lab:'A2 승',o:2.2,f:.38}]),mk('TOTAL','220.5',[{l:'언더',lab:'언더 220.5',o:1.7,f:.62},{l:'오버',lab:'오버 220.5',o:1.9,f:.38}])]};
// C: strong fav but total only 1.35 (below 1.4) or Betman-only → nothing
G.C={m:{sport:'축구',home:'H3',away:'A3',gmTs:'3'},M:[mk('MONEYLINE',null,[{l:'승',lab:'H3 승',o:1.2,f:.8},{l:'무',lab:'무',o:6,f:.12},{l:'패',lab:'A3 승',o:12,f:.08}]),mk('TOTAL','2.5',[{l:'언더',lab:'언더 2.5',o:2.8,f:.3},{l:'오버',lab:'오버 2.5',o:1.35,f:.7}]),mk('TOTAL','3.5',[{l:'언더',lab:'언더 3.5',o:1.6,f:.65,fsrc:'베트맨'},{l:'오버',lab:'오버 3.5',o:2,f:.35,fsrc:'베트맨'}])]};
const rows=m=>{const g=Object.values(G).find(z=>z.m===m);const L=[];for(const x of g.M)for(const c of x.ch)if(c.l!=='무')L.push(c);return {M:g.M,L};};
const F=new Function('r1108Games','r1085Rows','r1080Html','r1098Sig','r1098Verdict',blk+';return {r1133Ou};')(()=>Object.values(G).map(z=>z.m),rows,()=>'',()=>[],()=>['','m']);
const U=F.r1133Ou();assert.deepEqual(U.map(x=>x.c.lab),['오버 2.5']);assert.equal(U[0].fav.lab,'H1 승');// 63% beats 언더 3.5 60%
assert.ok(U.every(x=>x.c.o<=3&&((x.c.o>=1.4&&x.c.f>=.6)||(x.c.o>=1.6&&x.c.f>=.55))));
console.log('r1133 ok');
