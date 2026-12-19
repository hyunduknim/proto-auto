// R1227 (owner 12/20 06:10 "조합만든거 전부 다 삭제"): no combos are made or shown; old records stay stored
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync('자동마킹.js','utf8');
const c=vm.createContext({URL,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c);
assert.equal(run('R1227.on'),true);
// R617: no new combos even with good legs
run(`const mk=(no,fam,ps,h)=>({gmTs:"260125",sourceRound:125,no,date:"2099-01-02",time:String(10+h).padStart(2,"0")+":00",sport:"축구",league:"L",home:"H"+no,away:"A"+no,marketFamily:fam,line:fam==="MONEYLINE"?null:1.5,marked:true,representativeSelected:true,finalPick:fam==="TOTAL"?"언더":"승",finalOdds:1.6,pick:fam==="TOTAL"?"언더":"승",r554:{ps},calibratedProbability:ps,displayGrade:"추천"});
ST=createState();ST.round=125;ST.gmTs="260125";ST.markets=[mk(1,"HANDICAP",.72,1),mk(2,"HANDICAP",.71,2),mk(3,"MONEYLINE",.66,3),mk(4,"TOTAL",.65,4)];B=r617Step(ST);`);
assert.equal(run('B.list.length'),0,'r617 makes nothing');
// R732/R961: old records kept, nothing new added
run(`ST.r732Combos={list:[{id:"old:x",slot:"old",day:"2026-12-19",type:"all2",legs:[],p:.5,odds:2.1,status:"hit",counted:true}],tally:{hit:1,miss:0,void:0},slots:{},r995:1,r995b:1,r746:true,r963:2,r965:1};B2=r732Step(ST,Date.parse("2026-12-20T19:00:00+09:00"));`);
assert.equal(run('B2.list.length'),1,'old combo kept, none added');assert.equal(run('B2.tally.hit'),1,'tally kept');
// client: ★조합★ menu hidden, 🧮 조합 tab and ＋ 조합에 담기 buttons gone
assert.ok(src.includes(`<button id="tabPerf" type="button" onclick="setView('perf')" style="display:none">`),'menu hidden');
assert.ok(src.includes("const R1227C={on:true};function setView(v){if(R1227C.on&&v==='perf')v='marking';"),'perf view redirected');
assert.ok(src.includes("function r1108Btn(k,lab,o,p,g){if(R1227C.on)return '';"),'no add buttons');
assert.ok(src.includes(".filter(t=>!(R1227C.on&&t[0]==='calc'))"),'no calc tab');
assert.ok(src.includes('try{const B=R1227.on?null:st.r732Combos;'),'no Telegram combo lines');
console.log('r1227 ok');
