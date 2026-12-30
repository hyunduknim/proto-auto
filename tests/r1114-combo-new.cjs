// R1114 (owner 12/11 "조합도 낙첨이 너무많다 … 되도록 낙첨안되는 새로운계산법"): 2폴더 only, overseas number required, no 배구,
// chance = 해외 + 베트맨 평균, Claude·site only drop a leg when they pick the other side, Betman odds 1.32~1.70
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(fs.readFileSync('자동마킹.js','utf8').replace('const R1227={on:true};','const R1227={on:false};').replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);vm.runInContext('R1314.on=false',c);const run=x=>vm.runInContext(x,c);
run('currentRoundMarket=()=>true;r704Model=()=>null');
c.NOW=Date.parse('2026-12-12T11:20:00+09:00');run('Date.now=()=>NOW');
const mk=[];let no=1;const add=(sport,league,time,tag,ml,ov)=>{const g={gmTs:'260148',sport,league,date:'2026-12-12',time,home:tag+'H',away:tag+'A'};
 mk.push({...g,no:no++,marketFamily:'MONEYLINE',choices:ml,...(ov?{r507Overseas:{probs:ov}}:{})});return no-1;};
const good1=add('농구','NBA','12:00','G1',[{label:'승',odds:1.36},{label:'패',odds:2.95}],{승:.71,패:.29});
const good2=add('농구','NBA','13:00','G2',[{label:'승',odds:1.55},{label:'패',odds:2.4}],{승:.68,패:.32});mk[mk.length-1].marketFamily='HANDICAP';mk[mk.length-1].line=-3.5;/* R1121: 일반승 1개까지 · 2.00배 이상 */
const vetoNo=add('농구','NBA','12:30','VT',[{label:'승',odds:1.33},{label:'패',odds:3.1}],{승:.74,패:.26});
add('농구','NBA','14:00','BO',[{label:'승',odds:1.33},{label:'패',odds:3.1}],null);            // Betman only → out
add('배구','KOVO남','19:00','VB',[{label:'승',odds:1.33},{label:'패',odds:3.1}],{승:.75,패:.25}); // 배구 → out
add('농구','NBA','15:00','HI',[{label:'승',odds:1.85},{label:'패',odds:1.95}],{승:.62,패:.38});   // 1.85 → over 1.70
const posts=[{id:'2026-12-12-a-morning',groups:[{picks:[{gmTs:'260148',no:vetoNo,pick:'패',p:.55}]}]}];
const B0=()=>({list:[],tally:{hit:0,miss:0,void:0},slots:{},r995:1,r995b:1,r995Slots:[],r746:true});
c.ST={r732Combos:B0(),gmTs:'260148',markets:mk,r662Posts:posts};
const box=run('r732Step(ST,NOW)');
console.log('r1114',box.list.map(k=>k.type+' '+k.legs.map(l=>l.home+' '+l.odds+' '+l.ps+' ['+(l.votes||[]).join(',')+']').join(' | ')));
assert.ok(box.list.length>0,'조합이 만들어짐');
for(const k of box.list){assert.equal(k.r1114,1);
 for(const l of k.legs){assert.ok(['G1H','G2H'].includes(l.home),'해외 숫자 있고 반대 의견 없는 1.70 이하 경기만: '+l.home);}}
const l1=box.list[0].legs.find(l=>l.home==='G1H');const bf=(1/1.36)/(1/1.36+1/2.95);assert.ok(Math.abs(l1.ps-(.71+bf)/2)<.002,'확률 = 해외·베트맨 평균');
assert.ok(l1.votes.some(v=>/베트맨/.test(v)));
// record of the new way
for(const k of box.list){for(const l of k.legs){l.status='hit';}}
run("for(const k of ST.r732Combos.list)k.legs.forEach(l=>{l.status='hit'});r554LegStatus=(s,l)=>({status:l.status})");run('r732Step(ST,NOW)');
assert.ok(c.ST.r732Combos.tallyN.hit>=1,'새 계산법 기록');
const src=fs.readFileSync('자동마킹.js','utf8');assert.ok(src.includes("'1회차':'12/11')+'부터 · 2·3폴더 · 2.00배↑)")&&src.includes('해외·베트맨 배당 평균 · 클로드·사이트가 반대면 뺌'),'화면 문구');
console.log('r1114 ok',JSON.stringify(c.ST.r732Combos.tallyN));
