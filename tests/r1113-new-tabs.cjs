// R1113: 💰 1.5배↑ and 🔁 핸디 전환 tabs in 오늘의 BEST
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
const blk=s.slice(s.indexOf('function r1113Plus('),s.indexOf('function r1108Head(m){'));assert.ok(blk.length>200&&!blk.includes('`')&&!blk.includes('${')&&!blk.includes('\\'));
assert.ok(s.includes("['best','🏆 BEST'],['b15','💰 1.5배↑'],['hc','🔁 핸디 전환'],['ou','🔁 언오버 전환'],['calc',"));
const mk=(f,ln,ch)=>{const x={f,ln,no:f,ch:[]};x.ch=ch.map(c=>({...c,x,fsrc:c.fsrc||'피나클'}));return x;};
const G={};
// game A: soccer — 일반승 1.25 at 78% (too low) · 핸디 -1 home 1.85 at 56% · 언더 1.70 at 58%
G.A={m:{sport:'축구',home:'H1',away:'A1',gmTs:'1'},M:[mk('MONEYLINE',null,[{l:'승',lab:'H1 승',o:1.25,f:.78},{l:'무',lab:'무',o:5,f:.14},{l:'패',lab:'A1 승',o:9,f:.08}]),mk('HANDICAP','-1',[{l:'승',lab:'H1 -1 승',o:1.85,f:.56},{l:'무',lab:'핸디 무',o:3.6,f:.24},{l:'패',lab:'A1 +1 승',o:3.2,f:.2}]),mk('TOTAL','2.5',[{l:'언더',lab:'언더 2.5',o:1.7,f:.58},{l:'오버',lab:'오버 2.5',o:1.9,f:.42}])]};
// game B: basketball — away fav 1.20 at 80% · away -5.5 (home line +5.5 → 패) 1.75 at 57% · a 1.6 pick at 54% (too low chance)
G.B={m:{sport:'농구',home:'H2',away:'A2',gmTs:'2'},M:[mk('MONEYLINE',null,[{l:'승',lab:'H2 승',o:4,f:.2},{l:'패',lab:'A2 승',o:1.2,f:.8}]),mk('HANDICAP','5.5',[{l:'승',lab:'H2 +5.5 승',o:1.6,f:.43},{l:'패',lab:'A2 -5.5 승',o:1.75,f:.57}])]};
// game C: Betman-only chance → skipped everywhere
G.C={m:{sport:'배구',home:'H3',away:'A3',gmTs:'3'},M:[mk('MONEYLINE',null,[{l:'승',lab:'H3 승',o:1.2,f:.8,fsrc:'베트맨'},{l:'패',lab:'A3 승',o:4,f:.2,fsrc:'베트맨'}]),mk('HANDICAP','-2.5',[{l:'승',lab:'H3 -2.5 승',o:1.8,f:.6,fsrc:'베트맨'},{l:'패',lab:'A3 +2.5 승',o:1.8,f:.4,fsrc:'베트맨'}])]};
const rows=m=>{const g=Object.values(G).find(z=>z.m===m);const L=[];for(const x of g.M)for(const c of x.ch)if(c.l!=='무')L.push(c);return {M:g.M,L};};
const sig=(m,c)=>[[c.f>=.56?1:0,'확률']],ver=(c,S)=>c.f>=.6?['확신 높음','g']:c.f>=.52?['보통','m']:['약함','b'];
const F=new Function('r1108Games','r1085Rows','r1080Html','r1098Sig','r1098Verdict',blk+';return {r1113B15,r1113Hc};')(()=>Object.values(G).map(z=>z.m),rows,()=>'',sig,ver);
const B=F.r1113B15();assert.deepEqual(B.map(x=>x.c.lab),['언더 2.5','A2 -5.5 승']);// soccer: 언더 58% beats H1 -1 56%; sorted by chance
assert.ok(B.every(x=>x.c.o>=1.5&&x.c.o<=2.2&&x.c.f>=.55));
const H=F.r1113Hc();assert.deepEqual(H.map(x=>x.c.lab),['A2 -5.5 승','H1 -1 승']);assert.equal(H[0].fav.lab,'A2 승');
console.log('r1113 ok');
