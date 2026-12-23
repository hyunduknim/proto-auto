// R1300: the Pinnacle/Betfair log of a marked 일반승 survives the post-kick-off rebuild and reaches the settled record; picks stay untouched
const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
function grab(n){const i=src.indexOf('function '+n+'(');assert(i>=0,n);let d=0;for(let k=src.indexOf('{',src.indexOf(')',i));k<src.length;k++){if(src[k]==='{')d++;else if(src[k]==='}'&&--d===0)return src.slice(i,k+1);}}
const T={now:0,kick:1000};
const api=new Function('started','norm',src.match(/const R1300=\{[^\n]*\};/)[0]+['settlementLedgerKey','gameSeed','r1192Ch','r1300Log','officialOddsIdentity'].map(grab).join('\n')+';return {r1300Log,gameSeed};')(()=>T.now>=T.kick,x=>String(x));
const base=()=>({gmTs:'260152',no:7,date:'2026-12-24',time:'09:00',home:'A',away:'B',marketFamily:'MONEYLINE',line:null});
const mark={marked:true,representativeSelected:true,finalPick:'승',finalOdds:1.5,displayGrade:'추천'};
const st={markets:[{...base(),...mark},{...base(),no:8,marketFamily:'TOTAL',...mark,finalPick:'오버'}],settlementLedger:[],r507Overseas:{books:{}}};
const seed=api.gameSeed(st.markets[0]);
// no books yet → nothing written
api.r1300Log(st,T.now);assert.deepEqual(st.r1192L,{});
st.r507Overseas.books[seed]={ml:[['pinnacle',1.5,null,2.6],['betfair_ex_eu',1.7,null,2.3]]};
api.r1300Log(st,T.now);const z=st.r1192L['260152:7'];assert(z&&z.pn>.6&&z.bf<.6);assert.equal(Object.keys(st.r1192L).length,1,'일반승 only');
const picks=JSON.stringify(st.markets.map(m=>[m.marked,m.finalPick,m.finalOdds,m.displayGrade]));
// a later read without Betfair must not wipe the pair
st.r507Overseas.books[seed]={ml:[['pinnacle',1.45,null,2.8]]};api.r1300Log(st,T.now);assert.equal(st.r1192L['260152:7'].bf,z.bf);
// kick-off: rows rebuilt without r1192, odds gone or moving → the pre-kick-off pair comes back
T.now=2000;st.markets=[{...base(),...mark}];st.r507Overseas.books[seed]={ml:[['pinnacle',5,null,1.1],['betfair_ex_eu',5,null,1.1]]};
api.r1300Log(st,T.now);assert.deepEqual(st.markets[0].r1192,{pn:z.pn,bf:z.bf});
// settled row recorded without it, market already archived → filled
st.markets=[];st.settlementLedger=[{gmTs:'260152',no:7,marketFamily:'MONEYLINE',pick:'승',hit:true,r1192:null},{gmTs:'260152',no:7,marketFamily:'MONEYLINE',pick:'패',r1192:null}];
assert.equal(api.r1300Log(st,T.now),1);assert.deepEqual(st.settlementLedger[0].r1192,{pn:z.pn,bf:z.bf});assert.equal(st.settlementLedger[1].r1192,null,'other side stays empty');assert.equal(st.settlementLedger[0].hit,true);
// old entries pruned
api.r1300Log(st,T.now+13*86400e3);assert.deepEqual(st.r1192L,{});
// picks untouched by the log
T.now=0;const s2={markets:[{...base(),...mark},{...base(),no:8,marketFamily:'TOTAL',...mark,finalPick:'오버'}],r507Overseas:{books:{[seed]:{ml:[['pinnacle',1.5,null,2.6],['betfair_ex_eu',1.7,null,2.3]]}}}};api.r1300Log(s2,0);
assert.equal(JSON.stringify(s2.markets.map(m=>[m.marked,m.finalPick,m.finalOdds,m.displayGrade])),picks);
assert(src.includes('try{r1300Log(state,Date.now());}'),'called on every pass');
console.log('r1300 ok');
