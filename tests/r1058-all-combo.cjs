// R1058 (owner 12/2 11:12 "모든종목 자동조합도 만들어줘 · 2조합 3조합으로"): 🌐 전종목 2폴더·3폴더 — sports mixed, no hockey
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(fs.readFileSync('자동마킹.js','utf8').replace('const R1227={on:true};','const R1227={on:false};').replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);vm.runInContext('R1314.on=false',c);const run=x=>vm.runInContext(x,c);
run('currentRoundMarket=()=>true;r704Model=()=>null');
const now=Date.parse('2026-12-02T11:20:00+09:00');c.NOW=now;run('Date.now=()=>NOW');
const mk=[];let no=1;const add=(sport,league,time,i,pML)=>{const g={gmTs:'260143',sport,league,date:'2026-12-02',time,home:league+'H'+i,away:league+'A'+i};
 mk.push({...g,no:no++,marketFamily:'MONEYLINE',choices:sport==='축구'?[{label:'승',odds:1.5},{label:'무',odds:3.8},{label:'패',odds:5}]:[{label:'승',odds:1.5},{label:'패',odds:2.5}],r507Overseas:{probs:sport==='축구'?{승:pML,무:.2,패:.8-pML}:{승:pML,패:1-pML}}});
 mk.push({...g,no:no++,marketFamily:'HANDICAP',line:-1.5,choices:[{label:'승',odds:1.62},{label:'패',odds:2.15}],r507Overseas:{probs:{승:pML,패:1-pML}}});/* R1121: 일반승 말고 다른 다리도 */
 mk.push({...g,no:no++,marketFamily:'TOTAL',line:sport==='축구'?2.5:150.5,choices:[{label:'언더',odds:1.7},{label:'오버',odds:2.0}],r507Overseas:{probs:{언더:.72,오버:.28}}});};
for(let i=0;i<4;i++)add('농구','NBA','1'+(2+i%2)+':00',i,.74-i*.01);
add('농구','KBL','19:00',0,.68);add('배구','KOVO남','19:00',0,.67);add('축구','EPL','23:00',0,.69);add('축구','EPL','23:30',1,.66);
const site=new Set();for(const m of mk)if(m.marketFamily==='MONEYLINE'){m.marked=true;m.representativeSelected=true;m.finalPick='승';m.r771={p:m.r507Overseas.probs.승};}
const B0=()=>({list:[],tally:{hit:0,miss:0,void:0},slots:{},r995:1,r995b:1,r995Slots:[],r746:true});
c.ST={r732Combos:B0(),gmTs:'260143',markets:mk,r662Posts:[]};
const box=run('r732Step(ST,NOW)');const all=box.list.filter(k=>/^all/.test(k.type));
console.log('r1058',all.map(k=>k.type+' '+k.legs.map(l=>l.league+':'+l.marketFamily+':'+l.pick+' '+l.ps).join(', ')));
const a2=all.find(k=>k.type==='all2'),a3=all.find(k=>k.type==='all3');/* R1121: 2폴더·3폴더 둘 다 */assert.ok(a2&&a3,'2폴더·3폴더');for(const k of [a2,a3]){assert.ok(k.odds>=2,'2.00배 이상 '+k.odds);assert.ok(k.legs.filter(l=>l.marketFamily==='MONEYLINE').length<=1,'일반승 1개까지');}
assert.equal(a2.legs.length,2);if(a3){
const kind=l=>run('r900Cat('+JSON.stringify(l.league)+','+JSON.stringify(l.league==='EPL'?'축구':l.league==='KOVO남'?'배구':'농구')+')');
assert.equal(new Set(a2.legs.map(kind)).size,2,'2폴더는 서로 다른 종목');
assert.ok(Math.max(...Object.values(a3.legs.map(kind).reduce((o,k)=>(o[k]=(o[k]||0)+1,o),{})))<=2,'3폴더는 한 종목 2개까지');
assert.ok(a3.legs.filter(l=>l.league==='EPL'&&l.marketFamily==='MONEYLINE').length<=1,'축구 일반승 1개까지');
const g2=new Set(a2.legs.map(l=>l.seed)),g3=new Set(a3.legs.map(l=>l.seed));assert.ok([...g3].every(s=>!g2.has(s)),'같은 시간대 조합끼리 다른 경기');}
assert.equal(a2.label,'전종목 아침');
// evening slot
c.NOW=Date.parse('2026-12-02T18:25:00+09:00');run('r732Step(ST,NOW)');assert.ok(c.ST.r732Combos.list.some(k=>k.slot==='2026-12-02|all18'),'저녁 6시 전종목');
console.log('r1058 ok');
// R1060: an NBA slot of two 일반승 favourites still makes its 2폴더 (the 일반승 cap is soccer only)
{const mk2=[];let n2=1;for(let i=0;i<2;i++){const g={gmTs:'260143',sport:'농구',league:'NBA',date:'2026-12-02',time:'1'+(2+i)+':00',home:'N'+i,away:'M'+i};mk2.push({...g,no:n2++,marketFamily:'MONEYLINE',choices:[{label:'승',odds:1.42},{label:'패',odds:2.6}],r507Overseas:{probs:{승:.64,패:.36}},marked:true,representativeSelected:true,finalPick:'승',r771:{p:.63}});}
c.ST3={r732Combos:{list:[],tally:{hit:0,miss:0,void:0},slots:{},r995:1,r995b:1,r995Slots:[],r746:true},gmTs:'260143',markets:mk2,r662Posts:[]};c.NOW=Date.parse('2026-12-02T11:50:00+09:00');run('r732Step(ST3,NOW)');
const nb=c.ST3.r732Combos.list.find(k=>k.type==='nba');/* R1121 (owner 12/11 "너무 일반승 위주로는 하지말고"): a combo of two 일반승 is no longer made */assert.ok(!nb,'일반승 2개 조합 안 만듦');console.log('r1060/r1121 ok');}
