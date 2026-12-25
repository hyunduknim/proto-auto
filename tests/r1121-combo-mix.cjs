// R1121 (owner 12/11 16:27 "2폴더 3폴더 섞어서 만들어줘 그리고 너무 일반승 위주로는 하지말고 배당은 2.00배이상 만들어줘")
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(fs.readFileSync('자동마킹.js','utf8').replace('const R1227={on:true};','const R1227={on:false};').replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);vm.runInContext('R1314.on=false',c);const run=x=>vm.runInContext(x,c);
run('currentRoundMarket=()=>true;r704Model=()=>null');
// the picker alone
const L=(seed,fam,o,p,pick='승')=>({seed,fam,o,p,pick,m:{sport:'농구'}});
let r=run('r1121Pick')([L('a','MONEYLINE',1.36,.72),L('b','MONEYLINE',1.40,.70),L('c','HANDICAP',1.45,.66),L('d','TOTAL',1.38,.68,'오버')],2);
assert.ok(r,'2폴더 만들어짐');assert.ok(r.reduce((a,x)=>a*x.o,1)>=2,'2.00배 이상');assert.ok(r.filter(x=>x.fam==='MONEYLINE').length<=1,'일반승 1개까지');
r=run('r1121Pick')([L('a','HANDICAP',1.36,.72),L('b','TOTAL',1.40,.70,'오버')],2);assert.equal(r,null,'1.90배면 안 만듦');
r=run('r1121Pick')([L('a','MONEYLINE',1.5,.72),L('b','MONEYLINE',1.5,.70)],2);assert.equal(r,null,'일반승 2개면 안 만듦');
r=run('r1121Pick')([L('a','MONEYLINE',1.36,.72),L('b','HANDICAP',1.40,.70),L('c','TOTAL',1.38,.68,'오버'),L('d','MONEYLINE',1.33,.75)],3);
assert.ok(r&&r.length===3&&r.filter(x=>x.fam==='MONEYLINE').length===1,'3폴더 일반승 1개');
// a slot makes both a 2폴더 and a 3폴더
c.NOW=Date.parse('2026-12-12T11:20:00+09:00');run('Date.now=()=>NOW');
const mk=[];let no=1;for(let i=0;i<6;i++){const g={gmTs:'260148',sport:'농구',league:'NBA',date:'2026-12-12',time:(12+i)+':00',home:'H'+i,away:'A'+i};
 mk.push({...g,no:no++,marketFamily:'MONEYLINE',choices:[{label:'승',odds:1.38},{label:'패',odds:2.9}],r507Overseas:{probs:{승:.72,패:.28}}});
 mk.push({...g,no:no++,marketFamily:'HANDICAP',line:-3.5,choices:[{label:'승',odds:1.5},{label:'패',odds:2.45}],r507Overseas:{probs:{승:.69,패:.31}}});}
c.ST={r732Combos:{list:[],tally:{hit:0,miss:0,void:0},slots:{},r995:1,r995b:1,r995Slots:[],r746:true},gmTs:'260148',markets:mk,r662Posts:[]};
const box=run('r732Step(ST,NOW)');
console.log('r1121',box.list.map(k=>k.type+' '+k.odds+' '+k.legs.map(l=>l.home+':'+l.marketFamily+' '+l.odds).join(', ')));
const n2=box.list.find(k=>k.type==='nba'),n3=box.list.find(k=>k.type==='am3');assert.ok(n2&&n3,'2폴더·3폴더 섞어서');assert.equal(n3.legs.length,3);
for(const k of box.list){assert.ok(k.odds>=2,'2.00배 이상 '+k.odds);assert.ok(k.legs.filter(l=>l.marketFamily==='MONEYLINE').length<=1,'일반승 1개까지');assert.equal(k.r1121,1);}
console.log('r1121 ok');
// R1121b (owner 12/11 18:58 "조합 만들어난건 없네?"): a thin evening (one leg at 58%+) still makes its 전종목 combos from 55%+ legs
{c.NOW=Date.parse('2026-12-11T18:58:00+09:00');const mk=[];let no=1;const add=(sport,league,time,tag,fam,ch,pr,line)=>{mk.push({gmTs:'260149',sport,league,date:'2026-12-11',time,home:tag+'H',away:tag+'A',no:no++,marketFamily:fam,...(line!=null?{line}:{}),choices:ch,r507Overseas:{probs:pr}});};
add('축구','EPL','21:00','BOL','HANDICAP',[{label:'승',odds:2.15},{label:'패',odds:1.43}],{승:.36,패:.64},1.5);
add('축구','EPL','22:00','AUK','HANDICAP',[{label:'승',odds:2.05},{label:'패',odds:1.47}],{승:.39,패:.61},1.5);
add('농구','NBA','09:30','BOS','MONEYLINE',[{label:'승',odds:2.25},{label:'패',odds:1.59}],{승:.45,패:.55});mk[mk.length-1].date='2026-12-12';
c.ST4={r732Combos:{list:[],tally:{hit:0,miss:0,void:0},slots:{},r995:1,r995b:1,r995Slots:[],r746:true},gmTs:'260149',markets:mk,r662Posts:[{id:'2026-12-11-k-domestic',groups:[]}]};
const b=run('r732Step(ST4,NOW)');const ev=b.list.filter(k=>k.slot==='2026-12-11|all18');
console.log('r1121b',ev.map(k=>k.type+' '+k.odds+' '+k.legs.map(l=>l.home+' '+l.odds+' '+l.ps).join(', ')));
assert.ok(ev.some(k=>k.type==='all2'),'저녁 전종목 2폴더 나옴');for(const k of ev){assert.ok(k.odds>=2);assert.ok(k.legs.filter(l=>l.marketFamily==='MONEYLINE').length<=1);assert.ok(k.legs.every(l=>l.ps>=.55));}
console.log('r1121b ok');}
