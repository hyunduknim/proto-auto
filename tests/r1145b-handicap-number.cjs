const fs=require('fs'),path=require('path'),assert=require('assert');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
function grab(name){const i=src.indexOf('function '+name+'(');assert(i>=0,name);let d=0,j=src.indexOf('{',i);for(let k=j;k<src.length;k++){if(src[k]==='{')d++;else if(src[k]==='}'){d--;if(!d)return src.slice(i,k+1);}}}
const r1145Same=eval('('+grab('r1145Same')+')');
// handicap/total rows must carry the market's own number
assert.strictEqual(r1145Same({no:8972},{marketFamily:'HANDICAP',no:8973}),false);
assert.strictEqual(r1145Same({no:8973},{marketFamily:'HANDICAP',no:8973}),true);
assert.strictEqual(r1145Same({no:8970},{marketFamily:'TOTAL',no:8973}),false);
assert.strictEqual(r1145Same({},{marketFamily:'HANDICAP',no:8973}),true);
// moneyline unchanged (score row of another number is still usable)
assert.strictEqual(r1145Same({no:8970},{marketFamily:'MONEYLINE',no:8973}),true);
assert.strictEqual(src.split('!resultMatchesMarket(r,m)||!r1145Same(r,m))return false;res=r607Outcome(r,m)').length-1,2);
// one-time repair
const MEM={};const nowIso=()=>'x';
const R1145FIX=eval('('+src.match(/const R1145FIX=(\[[^\n]*?\]);/)[1]+')');
const r1145Fix=eval('('+grab('r1145Fix')+')');
const st={settlementLedger:[{gmTs:'260147',no:8973,marketFamily:'HANDICAP',pick:'패',hit:false,settlementStatus:'낙첨',result:'무',displayGrade:'추천',league:'EPL',odds:1.35},{gmTs:'260141',no:6764,marketFamily:'HANDICAP',pick:'승',hit:false,settlementStatus:'낙첨'}],
 r557Calib:{seen:['260147:8973'],grade:{'추천':{n:10,hits:5}},family:{'핸디캡':{n:10,hits:5}},league:{EPL:{n:4,hits:1}},roi:{'추천':{ret:3},'추천 이상 합계':{ret:4}}}};
r1145Fix(st);
assert.deepStrictEqual(st.r1145Fixed,['260147:8973']);
assert.strictEqual(st.settlementLedger[0].hit,true);assert.strictEqual(st.settlementLedger[0].settlementStatus,'적중');assert.strictEqual(st.settlementLedger[0].score,'2:1');
assert.strictEqual(st.settlementLedger[1].hit,false);// 셀타 +1 (1:2 → 2:2 무) stays 낙첨
assert.strictEqual(st.r557Calib.grade['추천'].hits,6);assert.strictEqual(st.r557Calib.family['핸디캡'].hits,6);
r1145Fix(st);assert.strictEqual(st.r557Calib.grade['추천'].hits,6);// runs once
assert(src.includes('try{r1066Fix(cur);}catch(_){}try{r1145Fix(cur);}catch(_){}'));
console.log('r1145b ok');
