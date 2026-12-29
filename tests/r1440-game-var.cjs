// R1440 (형님 12/30 02:36 "경기력분석에 경기변수,축구같은경우 경고 코너킥까지 만들어줘"): counted numbers only, matched to the right game, shown in 🏟 경기력 분석
const fs=require('fs'),os=require('os'),path=require('path'),cp=require('child_process'),assert=require('assert/strict');const R=path.join(__dirname,'..'),s=fs.readFileSync(R+'/자동마킹.js','utf8');
// 1. the collector: box scores, cards, goal minutes, too few games, a page of zeros
const py=`
import sys;sys.path.insert(0,'tools/apifootball')
import game_var as g
def ev(i,day,h,a,hs,as_,det=(),st=(5,4),fo=(10,9),done=True):
    T=lambda t,ha,s,c,f:{'homeAway':ha,'score':str(s),'team':{'id':t,'displayName':'T'+t},'statistics':[{'name':'wonCorners','displayValue':str(c)},{'name':'foulsCommitted','displayValue':str(f)},{'name':'totalShots','displayValue':'9' if f else '0'}]}
    return {'id':str(i),'date':'2026-12-%02dT15:00Z'%day,'status':{'type':{'completed':done,'name':'STATUS_FULL_TIME' if done else 'STATUS_SCHEDULED'}},'competitions':[{'venue':{'address':{'city':'X','country':'England'}},'competitors':[T('1' if h==1 else str(h),'home',hs,st[0],fo[0]),T(str(a),'away',as_,st[1],fo[1])],'details':[{'team':{'id':str(t)},'clock':{'displayValue':m},'scoringPlay':k=='g','yellowCard':k=='y','redCard':k=='r'} for t,m,k in det]}]}
D=[(1,"80'",'g'),(1,"10'",'y'),(2,"20'",'y'),(2,"90'+3'",'r')]
X=[g.soccer(ev(i,i,1,2,1,0,D),'soccer/eng.1') for i in range(1,6)]
assert X[0]['c']==[5,4] and X[0]['y']==[1,1] and X[0]['r']==[0,1] and X[0]['g']==[[80,0]]
z=g.soccer(ev(9,9,1,2,0,0,(),(0,0),(0,0)),'soccer/eng.1');assert 'c' not in z,'zeros are not a box score'
b=g.soccer(ev(8,8,1,2,2,0,D),'soccer/eng.1');assert 'g' not in b,'minutes that miss a goal are dropped'
n=g.soccer(ev(20,12,1,3,0,0,done=False),'soccer/uefa.champions')
E=g.index({x['i']:x for x in X+[z,n]});t=g.ts('2026-12-10T15:00Z');h=g.team(E,'1',t)
assert h['n']==5 and h['c']==[5.0,4.0] and h['c10']==0 and h['r']==[0,5] and h['fg']==[5,0,0] and h['lt']==[5,0] and h['nx']==[2.0,'uefa.champions','T3'],h
assert 'c' not in g.team(E,'1',g.ts('2026-12-04T10:00Z')),'three games are too few'
print('py ok')`;
const p=cp.spawnSync('python3',['-c',py],{cwd:R,encoding:'utf8'});assert(/py ok/.test(p.stdout),p.stderr);
// 2. page part
const a=s.indexOf('const R1440C={on:true}'),b=s.indexOf('function r1420Perf(',a);assert(a>0&&b>a);const page=s.slice(a,b);assert(!/`|\$\{|\\/.test(page),'page code sits in a template');
const H=new Function('r983Esc','r1420Nm','state','window',page+';return r1440Html')(x=>String(x),m=>[m.home,m.away],{r1440N:{'가|나':{H:{ot:[3,1],one:[2,2],p1:[5,5],p3:[9,2],b2b:1,g7:3,n:10},A:{ot:[2,2],one:[1,3],p1:[5,5],p3:[4,6],b2b:0,g7:3,n:10}}}},{});
const S={n:10,c:[6,3.5],c10:4,y:[1.2,2],r:[0,0],f:9,gn:10,fg:[6,0,0],fc:[0,1,3],lt:[3,1],g14:3,nx:[3,'uefa.champions','X']},T={n:8,c:[4,5.5],c10:3,y:[3,2],r:[2,0],f:12,gn:8,fg:[2,1,0],fc:[1,1,3],lt:[1,5],g14:2};
let h=H({sport:'축구',home:'가',away:'나',league:'EPL',r1440:{l:'eng.1',H:S,A:T,L:[100,10,3.4],w:[3,4.2,90,0,11,18]}},null,[['결장','홍길동 부상','r']]);
for(const t of ['경기변수','홍길동 부상','먼저 넣은 경기','6승','코너킥','6.0개','열 번 중 일곱 번','경고 · 퇴장','거친 경기','나 2번','챔피언스리그','주전을 아낄','비 4.2mm','10경기 · 8경기 평균'])assert(h.includes(t),t+'\n'+h);
h=H({sport:'축구',home:'가',away:'나',league:'K리그1'},null,[]);assert(!h,'nothing known, nothing shown');h=H({sport:'축구',home:'가',away:'나',league:'K리그1'},null,[['결장','없음','r']]);assert(/무료 자료가 없어/.test(h)&&!/[0-9]개/.test(h));
h=H({_nhl:true,home:'가',away:'나'},null,[]);assert(/연장이 8번/.test(h)&&/3피리어드에 가 쪽이/.test(h)&&/가 쪽이 이틀 연속/.test(h)&&!/코너킥/.test(h));
const L=(o)=>o.map((x,i)=>['2026-12-'+String(28-i*2),1,'t',x[0],x[1],x[0]>x[1]?1:-1]);h=H({sport:'농구',home:'가',away:'나',date:'2026-12-30'},{h:L([[80,78],[90,60],[70,69],[81,80],[60,75]]),a:L([[80,78],[60,90],[70,72],[81,90],[60,75]])},[]);assert(/3번을 다 이겼/.test(h)&&/3승 0패/.test(h),h);
// 3. wiring
assert(s.includes("settlementCheck('GAME_VAR',()=>r1440Refresh(cur))")&&s.includes('return r1440Info(state,rep||first)')&&s.includes('r1440N:(()=>'));const y=fs.readFileSync(R+'/.github/workflows/apifootball.yml','utf8');assert(y.includes('game_var.py')&&y.includes('git add game_var.json'));
console.log('r1440 ok');
