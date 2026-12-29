// R1386 (형님 12/29 "1번 2번 둘 다"): 📋 팀 성적표 — one line per finished Betman game with both teams, read from the official finished rounds (same source and pace as odds-history.cjs).
// usage: node tools/team-history.cjs <teams.json> <from gmTs> <to gmTs> — reads rounds that are not fully finished in the file yet; a round still being sold gives its finished games and is read again next time.
// row: [date, time, sport, league, home, away, home score, away score, 승무패 (0 홈승 · 1 무 · 2 원정승), 핸디 [home line, 0 홈 쪽 · 1 무 · 2 원정 쪽], 언오버 [line, 0 언더 · 1 같음 · 2 오버], volleyball only: points of both teams together (R1432)]
// A game sold with several lines keeps the one whose two prices are closest to each other (the main line).
const fs=require('fs');const {sport,get,zz}=require('./odds-history.cjs');
const num=v=>v==null||v===''||!isFinite(Number(v))?null:Number(v);
function rowsOf(R){const G=new Map();for(const x of R){const n=String(x.BETTYP_NM||''),t=String(x.BETTYP_TYP_ID),r=String(x.GAME_RESULT);if(/전반|홀짝|SUM|승[0-9]패|쿼터|이닝/.test(n)||!['0','1','2'].includes(r)||!['1','2','4','5','7','13'].includes(t))continue;
const dm=String(x.MCH_DTM||'').match(/^(\d\d)[.](\d\d)[.](\d\d).*?(\d\d):(\d\d)/);if(!dm)continue;const d='20'+dm[1]+'-'+dm[2]+'-'+dm[3],tm=dm[4]+':'+dm[5],h=String(x.HOME_TEAM||'').trim(),a=String(x.AWAY_TEAM||'').trim();if(!h||!a)continue;
const sp=sport(x),k=key([d,tm,sp,0,h,a]);let g=G.get(k);if(!g)G.set(k,g={v:[d,tm,sp,String(x.LEAG_CD_NM||'').split(':').pop().trim(),h,a,null,null,null,null,null],H:[],T:[]});
const L=num(x.WIN_HANDI),ow=num(x.ODDS_WIN),ol=num(x.ODDS_LOSE),bal=ow>1&&ol>1?Math.abs(Math.log(ow/ol)):8;
if(t==='1'||t==='2'){g.v[8]=Number(r);const s=String(x.MCH_SCORE||'').match(/^(\d+):(\d+)$/);if(s){g.v[6]=Number(s[1]);g.v[7]=Number(s[2]);}}
else if(t==='7'){if(L>0){const q=String(x.MCH_SCORE||'').match(/^(\d+):\d+$/);g.T.push([bal,L,Number(r),q?Number(q[1]):null]);}}
else if(L)g.H.push([bal,L,Number(r)]);}
for(const g of G.values()){const pick=(A,i)=>{for(const x of A.sort((p,q)=>p[0]-q[0])){g.v[i]=[x[1],x[2]];if(fits(g.v,i))return;}g.v[i]=null;};pick(g.H,9);pick(g.T,10);if(g.v[2]==='배구'&&g.v[10]){const x=g.T.find(x=>x[1]===g.v[10][0]&&x[3]>60);if(x)g.v[11]=x[3];}}
return [...G].map(([k,g])=>[k,g.v]);}
// about 1 line in 1,000 is listed with a number that does not match its own official result and the final score (the line moved after the listing): such a line is left out. Volleyball totals are points while the score is sets.
function fits(v,i){const x=v[i];if(!x||v[6]==null||(i===10&&v[2]==='배구'))return true;const d=i===9?v[6]+x[0]-v[7]:x[0]-v[6]-v[7];return (d>0?0:d<0?2:1)===x[1];}
function key(v){return [v[0],v[2]==='야구'?v[1]:'',v[2],v[4],v[5]].join('|');}
// how often the official result agrees with the score and the line (a check on the sign of the line)
function check(L){let ok=0,bad=0,ex=[];for(const v of L){if(v[6]==null)continue;const f=(d,r)=>{const w=d>0?0:d<0?2:1;if(w===r)ok++;else{bad++;if(ex.length<8)ex.push(JSON.stringify(v));}};if(v[9])f(v[6]+v[9][0]-v[7],v[9][1]);if(v[10]&&v[2]!=='배구')f(v[10][0]-v[6]-v[7],v[10][1]);if(v[8]!=null)f(v[6]-v[7],v[8]);}return {ok,bad,ex};}
module.exports={rowsOf,key,check};
if(require.main===module)(async()=>{const [,,file,a,b]=process.argv;let J={rounds:[],g:[]};try{J=JSON.parse(fs.readFileSync(file,'utf8'));}catch(_){}const M=new Map(J.g.map(v=>[key(v),v])),done=new Set(J.rounds.map(String));let added=0,fail=0,open=0;const n0=M.size;
for(let ts=Number(a);ts<=Number(b);ts++){if(done.has(String(ts)))continue;let d;try{d=await get(ts);}catch(e){console.log(ts,'ERR',String(e.message).slice(0,120));if(++fail>=2)break;continue;}fail=0;const R=Array.isArray(d.detlBody)?d.detlBody:[];if(!R.length){console.log(ts,'empty');if(ts%10000>=3&&J.rounds.length>100||ts%10000>=150)break;await zz(1200);continue;}
if(!added){const c={};for(const x of R)(c[x.BETTYP_TYP_ID+' '+x.BETTYP_NM]=c[x.BETTYP_TYP_ID+' '+x.BETTYP_NM]||[]).push([x.LEAG_CD_NM,x.MCH_DTM,x.HOME_TEAM,x.AWAY_TEAM,x.WIN_HANDI,x.ODDS_WIN,x.ODDS_DRAW,x.ODDS_LOSE,x.GAME_RESULT,x.MCH_SCORE].join(' ; '));for(const k in c)console.log('SAMPLE',ts,k,c[k].length,'|',c[k].slice(0,2).join(' || '));}
let live=false;if(R.filter(x=>!['0','1','2','4'].includes(String(x.GAME_RESULT))).length>R.length*.03){console.log(ts,'still open');live=true;}
for(const [k,v] of rowsOf(R)){/* an open round can carry a half-time result: only games that began 5 hours ago or more */if(live&&!(Date.parse(v[0]+'T'+v[1]+':00+09:00')<Date.now()-5*3600e3))continue;const o=M.get(k);if(o)for(let i=6;i<11;i++)if(v[i]==null)v[i]=o[i];if(o&&v[11]==null&&o[11]!=null)v[11]=o[11];M.set(k,v);}
if(!live)J.rounds.push(String(ts));if(live&&++open>=4)break;if(++added%20===0)console.log(ts,M.size);await zz(1200);}
for(const v of M.values())for(const i of [9,10])if(!fits(v,i))v[i]=null;J.g=[...M.values()].sort((x,y)=>(x[0]+x[1]).localeCompare(y[0]+y[1]));J.from=J.g[0]&&J.g[0][0];J.to=J.g.length?J.g[J.g.length-1][0]:null;J.at=new Date().toISOString();
if(added)fs.writeFileSync(file,JSON.stringify(J));const c=check(J.g);console.log('ADDED',added,'new games',J.g.length-n0,'rounds',J.rounds.length,'games',J.g.length,J.from,J.to,'check ok',c.ok,'bad',c.bad,c.ex.join(' '));process.exit(added?0:3);})();
