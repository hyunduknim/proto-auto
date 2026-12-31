// R1201 (owner 12/18 "1번"): screen fixes only — 배당분석 keeps every game with a pick, the 경기분석 warning only when another side is really rated higher, late 배당급변 legs graded from ESPN, and the 🔄 바뀐 추천 record.
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const page=s.indexOf('const INDEX=`');
// 1) 배당분석: a game with a pick is never hidden by the 55% rule
const i1=s.indexOf('if(R.c&&R1201.on)return true;const sp=R.c?P.p:');assert(i1>page,'pick games stay in the 배당분석 list');
assert(s.indexOf('const R1201={on:true};')>page,'page switch');
// 2) 경기분석 warning: same-source chance of another choice must be higher
const i2=s.indexOf('mk1201=cc?(');assert(i2>page,'warning compares same source');
const w=s.slice(i2,s.indexOf('dis1201=',i2)+200);assert(/ot1201>mp/.test(w),'only when another side is higher');
const dis=(ch,pick)=>{const cc=ch.find(z=>z.l===pick),mp=cc.pp!=null?cc.pp:cc.ap!=null?cc.ap:cc.b,k=cc.pp!=null?'pp':cc.ap!=null?'ap':'b';const ot=ch.filter(z=>z!==cc&&z[k]!=null).reduce((a,z)=>Math.max(a,Number(z[k])),-1);return ot>mp;};
assert(!dis([{l:'승',pp:.46},{l:'무',pp:.30},{l:'패',pp:.24}],'승'),'3-way favourite at 46% gets no warning');
assert(dis([{l:'승',pp:.45},{l:'패',pp:.55}],'승'),'real disagreement still warned');
assert(!s.includes("(mp!=null&&mp<.5?'<div class=\"y\"><i>!</i><span>배당은 반대 쪽"),'old under-50% rule gone');
// 3) late 배당급변 / 바뀐 추천 legs go to the R993 ESPN grading after 4h
assert(s.includes('...myLegs,...lateLegs.filter(lateOk)]){'),'late legs added to R993');
const m=s.match(/const R1201B=\{[^\n]*\};/);assert(m&&/late:4\*3600e3/.test(m[0]),'4 hours');
assert(s.indexOf('const R1201B=')<page,'server const');
// 4) 🔄 record: pub tallies both picks
const pub=s.match(/function r1201Pub\(state\)\{[\s\S]*?catch\(_\)\{return null;\}\}/);assert(pub,'pub');
const r1201Pub=new Function('const r1488New=()=>true;'+pub[0]+';return r1201Pub;')();
const L={a:{date:'2026-12-18',time:'09:00',home:'H',away:'A',nw:{leg:{pick:'오버',marketFamily:'TOTAL',line:225.5,odds:1.8},st:'hit',sc:'120:110'},old:{leg:{pick:'언더',marketFamily:'TOTAL',line:225.5,odds:1.9},st:'miss'}},
 b:{date:'2026-12-18',time:'10:00',home:'H2',away:'A2',nw:{leg:{pick:'승',marketFamily:'MONEYLINE',line:null,odds:1.6},st:'miss'},old:null},
 c:{date:'2026-12-19',time:'10:00',home:'H3',away:'A3',nw:{leg:{pick:'패',marketFamily:'MONEYLINE',line:null,odds:2.1}},old:{leg:{pick:'승',marketFamily:'MONEYLINE',line:null,odds:1.7}}}};
const P=r1201Pub({r1201:{L}});assert.deepStrictEqual(P.tot,{n:2,nw:1,on:1,old:0,pend:1});assert.strictEqual(P.list.length,3);assert.strictEqual(P.list[0].h,'H3');
assert(s.includes("try{r1201Step(state,Date.now());}catch(e){state.r1201Err="),'step runs');
assert(s.includes('r1201:(()=>{try{return r1201Pub(state);}catch(_){return null;}})(),'),'published');
assert(s.indexOf("바로 올라옵니다</div>')+r1201Rec();")>page,'record shown in the 🔄 box');
console.log('r1201 ok');
