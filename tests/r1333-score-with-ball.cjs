// R1333: the score, the quarter score and the ball change together. Checks the code is in and the quarter maths of live.py.
const fs=require('fs'),A=require('assert'),{execFileSync}=require('child_process'),path=require('path');
const s=fs.readFileSync(path.join(__dirname,'../자동마킹.js'),'utf8');
for(const x of ["R1333={wait:{nba:15000,nhl:15000,soc:15000}","function r1333Step","function r1333Sum","location.hash==='#synclog'"])A(s.includes(x),x);
const step=new Function(/function r1333Step[^\n]+/.exec(s)[0]+';return r1333Step;')();
let g=step({sp:'농구',hs:26,as:25,q:1,per:[[26,25]]},{q:2,c:'11:40',sc:[28,25]});A.deepStrictEqual([g.hs,g.per,g.q],[28,[[26,25],[2,0]],2]);
g=step({sp:'배구',hs:1,as:1,per:[[25,20],[20,25],[7,7]],gf:[[3,7,7,1]]},{gf:[3,8,7,2]});A.deepStrictEqual([g.hs,g.per[2],g.gf.length],[1,[8,7],2]);
const rally=new Function('const r1325L=(a,b,u)=>a+(b-a)*u;'+/function r1333Rally[^\n]+/.exec(s)[0]+';return r1333Rally;')();
/* the volleyball is always on the court, never jumps, and crosses above the net (2.43 m) */
let pb=rally(0);for(let t=.01;t<60;t+=.01){const b=rally(t);A(b.every(Number.isFinite)&&Math.abs(b[0])<9.2&&Math.abs(b[1])<4.6&&b[2]>.3&&b[2]<6,'on the court '+b);A(Math.hypot(b[0]-pb[0],b[1]-pb[1],b[2]-pb[2])<.25,'no jump at '+t);if(b[0]*pb[0]<0)A(b[2]>2.5,'over the net '+b[2]);pb=b;}
const py=`
import re
s=open(${JSON.stringify(path.join(__dirname,'../tools/live/live.py'))},encoding='utf-8').read()
ns={};exec(s[s.index('def per_plays'):s.index('def _nid')],ns)
P=lambda q,h,a:{'period':{'number':q},'homeScore':h,'awayScore':a}
def T(hs,as_,q,per,plays,want):
    g={'live':True,'sp':'농구','hs':hs,'as':as_,'q':q,'per':[list(x) for x in per]}
    if plays: g['per']=ns['per_plays'](plays,q,g['per'])
    ns['per_fix'](g); assert g['per']==want,(g['per'],want)
T(9,3,1,[[9,1]],None,[[9,3]])
T(30,25,2,[[26,25]],[P(1,28,25),P(2,30,25)],[[28,25],[2,0]])
T(28,25,2,[[26,25]],[P(1,28,25)],[[28,25],[0,0]])
T(105,102,5,[[25,25]]*4,[P(1,25,25),P(2,50,50),P(3,75,75),P(4,100,100),P(5,103,102)],[[25,25]]*4+[[5,2]])
`;execFileSync('python3',['-c',py],{stdio:'inherit'});console.log('r1333 ok');
