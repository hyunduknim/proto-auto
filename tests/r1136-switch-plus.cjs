// R1136: 핸디 전환 also lists 플핸 (1.31+, 50%+) · 언오버 전환 also takes 1.6~3.0 at 55%+
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
const blk=s.slice(s.indexOf('function r1113Plus('),s.indexOf('function r1108Head(m){'));assert.ok(blk.includes('function r1136Hp(')&&!blk.includes('`')&&!blk.includes('${')&&!blk.includes('\\'));
assert.ok(s.includes("else if(r1108Tab==='hc'){const C=r1113Hc().concat(r1136Hp())"));assert.ok(s.includes("(x.plus?'플핸으로':'핸디로')"));
const mk=(f,ln,ch)=>{const x={f,ln,no:f+ln,ch:[]};x.ch=ch.map(c=>({...c,x,fsrc:c.fsrc||'피나클'}));return x;};
const G={};
// A: soccer, PSV-like · -2 승 1.66 56% (마핸) · 텔스타 +2 승 2.9 33% (too low) · 오버 2.5 1.7 at 57% (new band)
G.A={m:{sport:'축구',home:'H1',away:'A1',gmTs:'1'},M:[mk('MONEYLINE',null,[{l:'승',lab:'H1 승',o:1.05,f:.85},{l:'무',lab:'무',o:9,f:.1},{l:'패',lab:'A1 승',o:20,f:.05}]),mk('HANDICAP','-2',[{l:'승',lab:'H1 -2 승',o:1.66,f:.56},{l:'무',lab:'핸디 무',o:4.2,f:.18},{l:'패',lab:'A1 +2 승',o:2.9,f:.33}]),mk('TOTAL','2.5',[{l:'언더',lab:'언더 2.5',o:2.0,f:.43},{l:'오버',lab:'오버 2.5',o:1.7,f:.57}])]};
// B: basketball fav 1.14 at 73% · B2 +8.5 승 1.74 at 52% (플핸 pick) · total 1.74 at 52% (no)
G.B={m:{sport:'농구',home:'H2',away:'A2',gmTs:'2'},M:[mk('MONEYLINE',null,[{l:'승',lab:'H2 승',o:1.14,f:.73},{l:'패',lab:'A2 승',o:3.7,f:.27}]),mk('HANDICAP','-8.5',[{l:'승',lab:'H2 -8.5 승',o:1.74,f:.48},{l:'패',lab:'A2 +8.5 승',o:1.74,f:.52}]),mk('TOTAL','227.5',[{l:'언더',lab:'언더 227.5',o:1.74,f:.52},{l:'오버',lab:'오버 227.5',o:1.74,f:.48}])]};
// C: not strong (fav 1.6) → nothing · D: strong but 플핸 only 1.25 or Betman-only → nothing
G.C={m:{sport:'농구',home:'H3',away:'A3',gmTs:'3'},M:[mk('MONEYLINE',null,[{l:'승',lab:'H3 승',o:1.6,f:.62},{l:'패',lab:'A3 승',o:2.2,f:.38}]),mk('HANDICAP','-3.5',[{l:'승',lab:'H3 -3.5 승',o:1.9,f:.45},{l:'패',lab:'A3 +3.5 승',o:1.8,f:.55}])]};
G.D={m:{sport:'축구',home:'H4',away:'A4',gmTs:'4'},M:[mk('MONEYLINE',null,[{l:'승',lab:'H4 승',o:1.3,f:.72},{l:'무',lab:'무',o:5,f:.17},{l:'패',lab:'A4 승',o:9,f:.11}]),mk('HANDICAP','-1',[{l:'승',lab:'H4 -1 승',o:2.1,f:.45},{l:'무',lab:'핸디 무',o:3.5,f:.27},{l:'패',lab:'A4 +1 승',o:1.25,f:.6,fsrc:'베트맨'}])]};
const rows=m=>{const g=Object.values(G).find(z=>z.m===m);const L=[];for(const x of g.M)for(const c of x.ch)if(c.l!=='무')L.push(c);return {M:g.M,L};};
const F=new Function('r1108Games','r1085Rows','r1080Html','r1098Sig','r1098Verdict',blk+';return {r1113Hc,r1136Hp,r1133Ou};')(()=>Object.values(G).map(z=>z.m),rows,()=>'',()=>[],()=>['','m']);
assert.deepEqual(F.r1136Hp().map(x=>x.c.lab),['A2 +8.5 승']);assert.ok(F.r1136Hp().every(x=>x.plus===1&&x.c.o>=1.31&&x.c.f>=.5));
assert.deepEqual(F.r1113Hc().map(x=>x.c.lab),['H1 -2 승']);// 마핸 rule unchanged
assert.deepEqual(F.r1133Ou().map(x=>x.c.lab),['오버 2.5']);// 1.7 at 57% now in · 1.74 at 52% stays out
console.log('r1136 ok');
