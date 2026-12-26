// R1335: a stopped game (time-out, break, review, injury) and the short strips, read from play lists as ESPN writes them and from Korean scores
const fs=require('fs'),A=require('assert'),path=require('path'),{execFileSync}=require('child_process');
const s=fs.readFileSync(path.join(__dirname,'../자동마킹.js'),'utf8'),i=s.indexOf('const R1335={'),j=s.indexOf('/* small tables on the board */');A(i>0&&j>i);
const R=new Function(s.slice(i,j)+';return r1335Read;')();
const ev=L=>L.map((v,k)=>['p'+k,v[0],v[1],v[2],v[3]||3,v[4]||'2:36',1e12+k]),rd=(k,L,x)=>R({...x,gx:{k,ev:ev(L)}}),st=r=>r.st&&[r.st.k,r.st.t,r.st.s];
const TO=['Full Timeout',1,'Spurs Full timeout'],SUB=['Substitution',1,'Mitchell Robinson enters the game for Jordan Walsh'],JS=['Jump Shot',0,'x makes 20-foot two point shot'];
A.deepStrictEqual(st(rd('nba',[JS,TO])),['to','작전타임',1]);A.deepStrictEqual(st(rd('nba',[TO,SUB,["Coach's Challenge (Overturned)",1,"(09:58) [Spurs] COACH'S CHALLENGE (CALL OVERTURNED) [Spurs] retain their timeout"]])),['to','작전타임',1]);
A.strictEqual(rd('nba',[TO,SUB,JS]).st,null);A.strictEqual(rd('nba',[TO,['Free Throw - 1 of 2',0,'x makes free throw 1 of 2']]).st,null);
A.deepStrictEqual(st(rd('nba',[["Coach's Challenge (replaycenter)",-1,"(03:48) [Heat] COACH'S CHALLENGE (CALL REPLAYCENTER)"]])),['rv','비디오 판독',-1]);
A.deepStrictEqual(st(rd('nba',[['End Period',-1,'End of the 2nd Quarter',2]])),['ht','하프타임',-1]);A.deepStrictEqual(st(rd('nba',[['End Period',-1,'End of the 3rd Quarter',3]])),['br','3쿼터 종료',-1]);
let b=rd('nba',[['Shooting Foul',0,'Julian Champagnie shooting foul'],SUB,['Substitution',1,'Hugo Gonzalez enters the game for Neemias Queta'],['Offensive Foul Turnover',1,'x offensive foul turnover'],['Flagrant Foul Type 1',1,'Karl-Anthony Towns flagrant foul type 1']]).bn.map(v=>[v.s,v.t,v.d]);
A.deepStrictEqual(b,[[0,'슛 동작 파울','Julian Champagnie'],[1,'선수 2명 교체','Mitchell Robinson, Hugo Gonzalez'],[1,'플래그런트 파울','Karl-Anthony Towns']]);
const H=t=>st(rd('nhl',[['Stoppage',-1,t]]));A.deepStrictEqual(H('TV Timeout'),['tv','광고 시간',-1]);A.deepStrictEqual(H('Timeout - Visitor'),['to','작전타임',1]);A.deepStrictEqual(H('Timeout - Home'),['to','작전타임',0]);A.deepStrictEqual(H('Icing'),['mi','아이싱',-1]);A.deepStrictEqual(H('Challenge Hm - off-side - no goal'),['rv','비디오 판독',0]);
A.strictEqual(rd('nhl',[['Stoppage',-1,'Icing'],['Face Off',0,'x']]).st,null);A.deepStrictEqual(rd('nhl',[['Cross checking',1,'Jonathan Aspirot Cross-checking against Ondrej Palat'],['Too Many Men on the Ice',0,"Too many men/ice served by Sam O'Reilly"]]).bn.map(v=>[v.s,v.t,v.d]),[[1,'2분 퇴장','스틱으로 밀치기 · Jonathan Aspirot'],[0,'2분 퇴장','선수 수 초과']]);
const HT=['halftime',-1,'First Half ends, Chelsea 0, Aston Villa 2.'],S2=['start-2nd-half',-1,'Second Half begins'];A.deepStrictEqual(st(rd('soc',[HT],{stx:'전반'})),['ht','하프타임',-1]);A.deepStrictEqual(st(rd('soc',[],{stx:'하프타임'})),['ht','하프타임',-1]);A.strictEqual(rd('soc',[HT,S2],{stx:'하프타임'}).st,null);
const DL=['start-delay',0,'Delay in match because of an injury Matty Cash (Aston Villa).'];A.deepStrictEqual(st(rd('soc',[DL])),['dl','부상 확인',0]);A.strictEqual(rd('soc',[DL,['end-delay',0,'Delay over.']]).st,null);
A.deepStrictEqual(rd('soc',[['yellow-card',1,'John McGinn (Aston Villa) is shown the yellow card for a bad foul.'],['red-card',1,'Second yellow card to João Gomes (Aston Villa) for a bad foul.'],['substitution',0,'Substitution, West Ham United. Valentín Castellanos replaces Manor Solomon because of an injury.'],['var---referee-decision-cancelled',0,'VAR Decision: No Goal Chelsea 0-2 Aston Villa.']]).bn.map(v=>[v.t,v.d]),[['경고','John McGinn'],['퇴장','João Gomes'],['선수 교체','Valentín Castellanos ↔ Manor Solomon'],['비디오 판독','골 취소']]);
/* Korean games: breaks and score events only, never a time-out */
const V=(per,gf)=>R({sp:'배구',per,gf}),K=(x)=>R({sp:'농구',...x});A.deepStrictEqual(st(V([[24,22]])),['pt','세트 포인트',0]);A.deepStrictEqual(st(V([[25,20],[25,20],[22,24]])),['pt','세트 포인트',1]);A.deepStrictEqual(st(V([[25,20],[25,20],[24,22]])),['pt','매치 포인트',0]);A.deepStrictEqual(st(V([[24,24]])),['pt','듀스',-1]);A.deepStrictEqual(st(V([[25,17]])),['br','1세트 종료',-1]);A.deepStrictEqual(st(V([[25,17],[0,0]])),['br','1세트 종료',-1]);A.strictEqual(V([[25,17],[1,0]]).st,null);A.deepStrictEqual(st(V([[25,20],[20,25],[25,20],[20,25],[13,14]])),['pt','매치 포인트',1]);
A.deepStrictEqual(V([[9,12]],[[1,9,8,1],[1,9,10,2],[1,9,12,3]]).bn.map(v=>v.t),['4점 연속 득점']);A.deepStrictEqual(V([[9,10]],[[1,9,8,1],[1,9,10,2]]).bn.map(v=>v.t),['역전!']);A.deepStrictEqual(V([[11,12]],[[1,9,11,1],[1,11,12,2]]).bn,[]);
A.deepStrictEqual(st(K({stx:'쿼터 휴식',per:[[23,14]]})),['br','1쿼터 종료',-1]);A.deepStrictEqual(st(K({stx:'하프타임',per:[[23,14],[1,2]]})),['ht','하프타임',-1]);A.strictEqual(K({stx:'2쿼터',per:[[23,14],[1,2]]}).st,null);
execFileSync('python3',['-W','ignore',path.join(__dirname,'r1335-kr-first-look.py')],{stdio:'ignore'});
execFileSync('python3',['-c',`
s=open(${JSON.stringify(path.join(__dirname,'../tools/live/live.py'))},encoding='utf-8').read();import datetime as dt
ns={'dt':dt};exec(s[s.index('def _ms'):s.index('def gx_soc')],ns)
P=[{'id':str(i),'type':{'text':'Full Timeout'},'team':{'id':'9'},'text':'x','period':{'number':1},'clock':{'displayValue':'1:00'},'wallclock':'2026-12-26T03:51:56Z'} for i in range(20)]
r=ns['gx_ev']({'plays':P},'9');assert len(r)==14 and r[-1]==['19','Full Timeout',0,'x',1,'1:00',1798257116000],r[-1]
r=ns['gx_evs']({'commentary':[{'text':'Lineups'},{'play':{'id':'1','type':{'type':'halftime'},'text':'First Half ends'}},{'play':{'id':'1','type':{'type':'halftime'}}}]},'A');assert len(r)==1 and r[0][1:3]==['halftime',-1],r
`],{stdio:'inherit'});console.log('r1335 ok');
/* 국내농구: the ball moves over the court without a jump and never goes to the rim (3.05 m) */
{const q=new Function('const r1325L=(a,b,u)=>a+(b-a)*u,r1329S=u=>u<=0?0:u>=1?1:u*u*(3-2*u);'+/function r1335Dr[^\n]+/.exec(s)[0]+';return r1335Dr;')();let o=q(0);for(let t=.01;t<90;t+=.01){const c=q(t);A(c.every(Number.isFinite)&&Math.abs(c[0])<14&&Math.abs(c[1])<7.3&&c[2]>.4&&c[2]<2.6,'on the court '+c);A(Math.hypot(c[0]-o[0],c[1]-o[1],c[2]-o[2])<.35,'no jump at '+t.toFixed(2)+' '+o+' → '+c);o=c;}}
/* 국내농구 점수 차 흐름: from 0:0, quarters in their own places, never backwards */
{const fl=new Function(/function r1335Fl[^\n]+/.exec(s)[0]+';return r1335Fl;')();const r=fl({per:[[23,14],[16,17]],clock:'8분',stx:'2쿼터',gf:[[2,23,14,1],[2,23,16,2],[2,37,24,3],[2,39,31,4]]});
A.deepStrictEqual(r.V,[[0,'1쿼터'],[600,'2쿼터']]);A.strictEqual(r.mx,2400);A.deepStrictEqual(r.R[0],[0,0,0]);A.deepStrictEqual(r.R[1],[600,23,14,0,1]);A.deepStrictEqual(r.R[r.R.length-1],[1050,39,31]);for(let i=1;i<r.R.length;i++)A(r.R[i][0]>=r.R[i-1][0]);A.strictEqual(r.R.length,5);
A.strictEqual(fl({per:[[20,20],[20,20],[20,20],[20,20],[5,7]],fin:1,gf:[]}).mx,2700);}
/* the board fades in once and then stands still, also when a redraw starts a little earlier than the last one */
{const go=new Function(/function r1335Go[^\n]+/.exec(s)[0]+';return r1335Go;')(),p={st:{k:'to'}};let n=1000;go(p,false,n);for(let i=0;i<40;i++)go(p,false,n+=17);A.strictEqual(p.sa,1);for(let i=0;i<50;i++){go(p,false,n+=i%7?83:-20);A.strictEqual(p.sa,1);}A.strictEqual(go(p,false,n),false);p.st=null;for(let i=0;i<40;i++)go(p,false,n+=17);A.strictEqual(p.sa,0);}
