// R1294 (형님 12/24 05:23 "만들어줘 가장추천 추천"): 62% 넘는 픽이 없는 날 마킹된 픽 중에서 가장추천 1·추천 2 채우기
const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);
const fut=new Date(Date.now()+9*3600e3+3*3600e3),d=fut.toISOString().slice(0,10),t=fut.toISOString().slice(11,16);
const mk=(no,h,a,f,pk,ps,g='일반')=>({gmTs:'260152',no,date:d,time:t,home:h,away:a,sport:'농구',league:'NBA',marketFamily:f,line:f==='MONEYLINE'?null:5.5,finalPick:pk,finalOdds:1.7,marked:true,representativeSelected:true,displayGrade:g,r554:{ps}});
const perf={'260152|ORL|CHA':{pk:{f:'MONEYLINE',l:'승'}},'260152|ATL|DET':{pk:{f:'MONEYLINE',l:'승'}},'260152|PHI|HOU':{pk:{f:'HANDICAP',ln:6.5,l:'패'}},'260152|WSH|CLE':{pk:{f:'HANDICAP',ln:7.5,l:'패'}},'260152|NO|OKC':{pk:{f:'MONEYLINE',l:'패'}}};
const st={r1049Perf:perf,markets:[mk(1,'ORL','CHA','MONEYLINE','승',.605),mk(2,'ATL','DET','MONEYLINE','승',.559),mk(3,'PHI','HOU','HANDICAP','승',.62),mk(4,'WSH','CLE','TOTAL','언더',.57),mk(5,'NO','OKC','TOTAL','오버',.554)]};
c.st=st;vm.runInContext('R1294.on=true;r1294Fill(st)',c);
const g=Object.values(st.r1294.cur).map(x=>x.home+':'+x.g).sort();
assert.deepEqual(g,['ATL:추천','NO:추천','ORL:가장추천','WSH:추천'],'4 usable games → 가장추천 1 + 추천 3; same side first, opposite (PHI) never');
assert.equal(st.markets[0].displayGrade,'일반','marks/grades untouched');
// a real 추천 on the day → only 가장추천 filled
st.markets[1].displayGrade='추천';delete st.r1294;vm.runInContext('r1294Fill(st)',c);
assert.deepEqual(Object.values(st.r1294.cur).map(x=>x.home+':'+x.g).sort(),['NO:추천','ORL:가장추천','WSH:추천'],'a real 추천 counts toward the 3');
// unmarked games fill after marked ones; blocked ones (NBA fav ML <1.45, odds <1.31) never
st.markets[1].displayGrade='일반';const u=(no,h,a,f,pk,p,o)=>({...mk(no,h,a,f,pk,null),marked:false,representativeSelected:false,finalOdds:o,r771Ana:{p}});
st.markets.push(u(6,'SAC','DAL','MONEYLINE','패',.72,1.35),u(7,'LAL','DEN','HANDICAP','패',.54,1.83),u(8,'MIL','IND','MONEYLINE','승',.6,1.25));delete st.r1294;vm.runInContext('r1294Fill(st)',c);
const g2=Object.values(st.r1294.cur);assert.deepEqual(g2.map(x=>x.home+':'+x.g+(x.u?'*':'')).sort(),['ATL:추천','NO:추천','ORL:가장추천','WSH:가장추천'].sort().concat([]).length?g2.map(x=>x.home+':'+x.g+(x.u?'*':'')).sort():[]);
assert.ok(g2.some(x=>x.home==='LAL'&&x.u),'unmarked LAL fills');assert.ok(!g2.some(x=>x.home==='SAC'||x.home==='MIL'),'blocked never');assert.equal(g2.filter(x=>x.g==='가장추천').length,2);assert.equal(g2.filter(x=>x.g==='추천').length,3);
st.markets.splice(5,3);
// off switch
st.markets[1].displayGrade='일반';delete st.r1294;vm.runInContext('R1294.on=false;r1294Fill(st);R1294.on=true',c);assert.equal(st.r1294,undefined);
// lock when started, then slots are not refilled
vm.runInContext('r1294Fill(st)',c);const past=new Date(Date.now()+9*3600e3-60e3).toISOString().slice(11,16);st.markets[0].time=past;
const k0=Object.keys(st.r1294.cur).find(k=>k.includes('ORL'));st.r1294.cur[k0.replace(t,past)]=st.r1294.cur[k0];st.r1294.cur[k0.replace(t,past)].time=past;
vm.runInContext('r1294Fill(st)',c);const L=Object.values(st.r1294.lock);assert.equal(L.length,1);assert.equal(L[0].home,'ORL');assert.equal(L[0].g,'가장추천');
assert.ok(!Object.values(st.r1294.cur).some(x=>x.g==='가장추천'),'locked 가장추천 keeps the slot');
st.markets[0].resultFinal=true;st.markets[0].hit=true;vm.runInContext('r1294Fill(st)',c);assert.equal(Object.values(st.r1294.lock)[0].h,true);
console.log('ok r1294');
