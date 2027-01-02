// R1504 (owner 1/2 12:43): 시즌 순위 · 시즌 성적 · 최근 5경기 for both teams on every 경기분석 card
const fs=require('fs'),path=require('path'),assert=require('assert/strict');const s=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
const a=s.indexOf('/* R1386 (owner 12/29 03:21)'),b=s.indexOf('function r734Band(');assert(a>0&&b>a);
const S=new Function('MEM','fetch',s.slice(a,b)+';return {r1386Build,r1504Pub,r1504Tab,r1504Row,R1504};')({},async()=>({ok:false}));
// a made-up A리그: 12 clubs, each game 2:1 for the club with the lower number → the order is known
const C=Array.from({length:12},(_,i)=>'클럽'+String.fromCharCode(97+i)),L=[];let d=1;for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)L.push(['2026-10-'+String(1+(d++%28)).padStart(2,'0'),'18:00','축구','A리그',C[i],C[j],2,1,0,null,null]);
let v=S.r1386Build(L),P=S.r1504Pub(v,[['축구',C[0],C[11],'2026-11-05'],['축구',C[3],'없는팀','2026-11-05']],null,Date.parse('2026-11-04T00:00:00Z')).P;
assert.deepEqual(P[0].s[0].slice(0,3),['1위','11승0무0패',11]);assert.deepEqual(P[0].s[1].slice(0,3),['12위','0승0무11패',11]);assert.equal(P[0].h.length,10);assert.equal(P[1].s[0][0],'4위');assert.equal(P[1].s[1],null,'an unknown team gets no number');
// one club missing = no table, no place
v=S.r1386Build(L.filter(r=>r[4]!==C[0]&&r[5]!==C[0]));assert.equal(S.r1504Pub(v,[['축구',C[3],C[4],'2026-11-05']],null,Date.parse('2026-11-04T00:00:00Z')).P[0].s[0],null);
// V-리그 points and hockey overtime
const g=(a,b,x)=>['2026-11-01',1,'x',a,b,a>b?1:a<b?-1:0,null,null,null,null,x||0];let q=S.r1504Row('배구|가','KOVO남','배구',[g(3,0),g(3,2),g(2,3),g(1,3)],36);assert.deepEqual([q.pt,q.w,q.l],[6,2,2]);
q=S.r1504Row('하키|보스턴','NHL','하키',[g(3,1),g(2,2,1),g(2,2,-1),g(2,2,2),g(0,1)],82);assert.deepEqual([q.w,q.l,q.o,q.pt,q.rw,q.ro,q.gr],[3,1,1,7,1,2,'애틀랜틱']);
// the checked table of 리그 분석 plus one later result
const J={at:'x',L:{epl:{last:'2026-12-30T20:15Z',tb:Array.from({length:20},(_,i)=>['팀'+String.fromCharCode(97+i),10,30-i,'5승 2무 3패','','','WWDLW','','',0,[],[],0,0,1.5,1,10-i])}}},R=[['2026-12-31','05:15','축구','EPL','팀a','팀b',1,0,0,null,null],['2027-01-01','23:00','축구','EPL','팀c','팀a',3,0,0,null,null]];
P=S.r1504Pub(S.r1386Build(R),[['축구','팀a','팀c','2027-01-05']],J,Date.parse('2027-01-04T00:00:00Z')).P[0];assert.deepEqual(P.s[1].slice(0,3),['1위','6승2무3패',11]);assert.deepEqual(P.s[0].slice(0,3),['2위','5승2무4패',11]);
// page part
const x=s.indexOf('const R1504C={on:true}'),y=s.indexOf('/* two teams side by side',x);assert(x>0&&y>x);const page=s.slice(x,y);assert(!/`|\$\{|\\/.test(page),'page code sits in a template');
const who=(t,H,A)=>t.includes(H)?'h':t.includes(A)?'a':null,F=new Function('r1420D','r1420Id','r1420Rows','r1256Seg',page+';return {r1504Rows};');
const m={home:'가',away:'나',sport:'축구',league:'A리그'},z=(rows,D)=>F(new Map([['k',D]]),()=>'k',()=>({all:rows.map(r=>({k:r[0],t:r[1]}))}),who).r1504Rows(m,{}, '가','나',D.h?D:null);
const w=(n,r)=>Array.from({length:n},()=>['2026-12-01',1,'x',1,0,r]);
assert.deepEqual(z([['시즌 순위','가 1위 6승1무2패 · 나 꼴찌 0승3무4패']],{h:w(5,1),a:w(2,-1),s:[['2위','6승1무2패',9,.7,'A리그',null],['12위','0승3무4패',7,.2,'A리그',null]]}).map(r=>r.slice(1)),[['2위','12위','h'],['6승1무2패','0승3무4패','h'],['5승0무0패','0승0무2패 (2경기)',null]]);
assert.deepEqual(z([['시즌 순위','가 공동 3위 7승1무2패 · 나손보 5위 4승3무3패']],{h:[],a:[],s:[['2위','6승1무2패',9,.7,'A리그',null],null]}).slice(0,2).map(r=>r.slice(1,3)),[['공동 3위','5위'],['7승1무2패','4승3무3패']],'a text that already holds a later game wins; the other club is the other team');
assert.equal(z([],{h:[],a:[],s:[['2위','6승1무2패',9,.7,'A리그',null],null]})[0][2],'자료 없음');
console.log('r1504 ok');
