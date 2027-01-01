// R1336 (owner 12/26 15:23, 15:26): between two scores the ball lies still; volleyball = one ball down in the court of the side that lost the point; basketball = only 2 and 3 point shots that went in
const fs=require('fs'),A=require('assert'),path=require('path');const s=fs.readFileSync(path.join(__dirname,'../자동마킹.js'),'utf8');
for(const x of ['r1335Dr','r1333Rally'])A(!s.includes(x),x+' is gone');
const line=n=>{const m=new RegExp('^(?:function|const) '+n+'[^\\n]+','m').exec(s);A(m,n);return m[0];};
const i=s.indexOf('function r1325Spec('),j=s.indexOf('function r1325Go(p)',i);
const M=new Function(line('r1325L=')+line('r1329B')+'const r1325K={nba:{r:.44},vol:{r:.42},soccer:{r:.6},nhl:{r:.1}};'+line('r1336At')+line('r1336Tx')+s.slice(i,j)+';return {r1325Spec,r1336At,r1336Tx};')();
const run=(k,v,pos)=>{const S=M.r1325Spec({k,pos},v),P=[];let c=0;for(const z of S)for(let u=0;u<=1.0001;u+=.01){const b=z.f(Math.min(1,u),u*z.d);A(b.every(Number.isFinite),k);P.push([c,z.c||0,...b]);}return {S,P,end:S[S.length-1].end};};
/* volleyball: s=0 is at home on the left (x<0); the ball lands in the other court, inside the lines (9 x 4.5), and stays there */
for(const s0 of [0,1])for(const w of [-2.4,-1,0,.8,2.4]){const v={s:s0,p:[(s0?1:-1)*.9,w],t:'spike',n:1,lv:1},r=run('vol',v,[3,3,.42]),sd=s0?-1:1;A.strictEqual(r.S.length,2,'one shot, no passes');const hit=r.S[0].f(r.S[0].hit);for(const b of [hit,r.end]){A(b[0]*sd>0&&Math.abs(b[0])<9&&Math.abs(b[1])<4.5,'in the court '+b);}
let cr=0,o=null;for(const b of r.P){if(o&&Math.sign(o[2])!==Math.sign(b[2]))cr++;o=b;}A(cr<=1,'over the net once');A.deepStrictEqual(r.end,M.r1336At('vol',v));}
/* basketball: the shot starts where it was taken; afterwards the ball lies under the basket */
for(const n of [2,3])for(const s0 of [0,1]){const v={s:s0,p:[(s0?1:-1)*(12.16-(n===3?7.4:2.6)),1],t:'made',n,lv:1},r=run('nba',v,[-10,3,.44]);A(Math.hypot(r.P[0][2]-v.p[0],r.P[0][3]-v.p[1])<.01,'starts at the shot');A(r.S.some(z=>z.c&&z.hit>0),'goes in');const f=r.S[r.S.length-1].f(1,r.S[r.S.length-1].d);A(Math.hypot(...f.map((z,i)=>z-r.end[i]))<.12,'comes to rest '+f+' '+r.end);A(r.end[0]*(s0?1:-1)>9);}
/* told in words: a free throw as it happens, several baskets at once; the ball does not move */
for(const v of [{s:1,p:[7,0],t:'made',n:1,ft:1,lv:1},{s:0,p:[-7,0],t:'made',n:5,lv:1},{s:0,p:[-7,0],t:'made',n:1,mx:1}]){const r=run('nba',v,[5,1,.44]);A.strictEqual(r.S.length,1);A(r.P.every(b=>b[2]===5&&b[3]===1),'still');A(r.S[0].hit>=0,'the score changes with the words');}
{const r=run('nba',{s:0,p:[-7,0],t:'made',n:3,mx:2},[5,1,.44]);A(r.S.length>1,'both sides scored: the bigger basket is played');}
A(run('nba',{s:1,p:[7,0],t:'made',n:1,ft:1},[5,1,.44]).S.length>2,'the button still plays the free throw');
A(s.includes("!r1333Big(l)&&p.k!=='nba'&&!h.till"),'a missed basketball shot plays nothing');console.log('r1336 ok');
