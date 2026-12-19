// R1219 (형님 12/19 "전종목에 넣어달라는데 왜 안넣어줘? 하키는 왜 빠졌음?"): hockey 경기분석 cards get Pinnacle % box, 배당급변, 배당흐름, 배당전문가;
// Betman games without Pinnacle get a Betman-only 배당급변
const fs=require('fs'),path=require('path'),assert=require('assert');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
function grab(name){const i=src.lastIndexOf('function '+name+'(');assert(i>=0,name);let d=0,j=src.indexOf('{',i);for(let k=j;k<src.length;k++){if(src[k]==='{')d++;else if(src[k]==='}'){d--;if(!d)return src.slice(i,k+1);}}}
(async()=>{
// server: refresh reads Pinnacle only for hockey analyses, keeps history per game
const ev=(o)=>({home_team:'Carolina Hurricanes',away_team:'Columbus Blue Jackets',commence_time:new Date(Date.now()+5*3600e3).toISOString(),bookmakers:[{key:'pinnacle',markets:[{key:'h2h',outcomes:[{name:'Carolina Hurricanes',price:o},{name:'Columbus Blue Jackets',price:3.1}]},{key:'spreads',outcomes:[{name:'Carolina Hurricanes',price:2.2,point:-1.5},{name:'Columbus Blue Jackets',price:1.7,point:1.5}]},{key:'totals',outcomes:[{name:'Over',price:1.95,point:6},{name:'Under',price:1.9,point:6}]}]}]});
let calls=0,price=1.6;
const S=new Function('r507Get','r507Opts',"const R841={sport:'icehockey_nhl'};const R841KR={'Carolina Hurricanes':'캐롤라이나','Columbus Blue Jackets':'콜럼버스'};const R1219={on:true,every:60*60000,soon:15*60000,max:10,floor:1500,keep:30};"+grab('r1219Pt')+'async '+grab('r1219Refresh')+grab('r1219Pub')+';return {r1219Refresh,r1219Pub};')(async()=>{calls++;return {data:[ev(price)],usage:{remaining:5000}};},()=>({key:'k'}));
const st={r1049Perf:{'000000|캐롤라이나|콜럼버스':{t:new Date(Date.now()+5*3600e3).toISOString()}}};
let r=await S.r1219Refresh(st,{});assert.strictEqual(r.n,1);assert.strictEqual(calls,1);
r=await S.r1219Refresh(st,{});assert.strictEqual(r.skip,'wait','waits an hour');assert.strictEqual(calls,1);
st.r1219.at-=61*60000;price=1.3;await S.r1219Refresh(st,{});assert.strictEqual(calls,2);
const g=st.r1219.games['캐롤라이나|콜럼버스'];assert.strictEqual(g.h.length,2);assert.deepStrictEqual(g.h[1].slice(1),[1.3,3.1,-1.5,2.2,1.7,6,1.95,1.9]);
const st2={r1049Perf:{}};r=await S.r1219Refresh(st2,{});assert.strictEqual(r.skip,'no-games');assert.strictEqual(calls,2,'no hockey cards -> no credits spent');
const pub=S.r1219Pub(st);assert(pub.games['캐롤라이나|콜럼버스']);
// client: card pieces
const state={r1219:pub,r841:{posts:[{picks:[{hk:'캐롤라이나',ak:'콜럼버스',fam:'MONEYLINE',side:'h',pick:'홈승',line:null}]}]}};
const C=new Function('state',"const R1219H={on:true};const R1228={on:false};const r560N=x=>String(x);const r983Esc=v=>String(v==null?'':v);function r1006Fam(f,l){return '['+f+']';}function r1006Tbl(t,lb,rows){return rows.length>=2?'<table>'+t+'</table>':'';}"+['r1219G','r1219Mk','r1219Pk','r1219Fav','r1219Steam','r1219Flow','r1219Expert','r1219Top','r1219Bot'].map(grab).join('')+';return {r1219Top,r1219Bot};')(state);
const m={home:'캐롤라이나',away:'콜럼버스'};
const top=C.r1219Top(m);assert(top.includes('일반승')&&top.includes('핸디캡')&&top.includes('언오버'),'3 markets');assert(top.includes('자동마킹이 없습니다')&&top.includes('추천픽은 <b>캐롤라이나 승'),'no automark line + hockey pick');
assert(top.includes('배당급변'),'1.60->1.30 moved 4%p+ '+top);
const bot=C.r1219Bot(m);assert(!bot.includes('📈 배당흐름'),'R1220: no flow on hockey');assert(bot.includes('🧠 배당전문가 판단')&&bot.includes('① 배당이 말하는 확률')&&bot.includes('② 가격')&&bot.includes('③ 배당 흐름'),'expert lines');assert(bot.includes('하키 추천픽'),'compare line');
assert.strictEqual(C.r1219Bot({home:'x',away:'y'}),'','no odds -> no bottom');assert(C.r1219Top({home:'x',away:'y'}).includes('배당 대기 중'),'waiting line');
// Betman-only 배당급변
const B=new Function('rows','fd',"const R1219H={on:true};const r983Esc=v=>String(v);function r1085Rows(){return rows;}function r485FlowData(r){return fd(r);}function r1178Lab(x){return x.l;}"+grab('r1219Bet')+';return r1219Bet;');
const mm={home:'KCC',away:'LG',marketRows:[{marketFamily:'MONEYLINE',line:null}]};
const fdrop=()=>({choices:[{label:'승',first:1.9,current:1.7},{label:'패',first:1.8,current:1.95}]});
assert(B({M:[{ch:[{}]}]},fdrop)(mm).includes('베트맨 배당이 처음보다 크게 내려갔습니다'),'betman drop badge');
assert.strictEqual(B({M:[{ch:[{pp:.5}]}]},fdrop)(mm),'','pinnacle game -> no betman badge');
assert.strictEqual(B({M:[{ch:[{}]}]},()=>({choices:[{label:'승',first:1.9,current:1.85}]}))(mm),'','small move -> none');
// hockey post for another day not made yet -> says when it comes
const C2=new Function('state',"const R1219H={on:true};const R1228={on:false};const r560N=x=>String(x);const r983Esc=v=>String(v==null?'':v);function r1006Fam(f,l){return '['+f+']';}function r1006Tbl(t,lb,rows){return '';}"+['r1219G','r1219Mk','r1219Pk','r1219Fav','r1219Steam','r1219Flow','r1219Expert','r1219Top','r1219Bot'].map(grab).join('')+';return {r1219Top,r1219Bot};')({r1219:pub,r841:{posts:[{day:'2026-12-19',picks:[]}]}});
const m2={home:'캐롤라이나',away:'콜럼버스',date:'2026-12-20'};assert(C2.r1219Top(m2).includes('첫 경기 1시간쯤 전에')&&C2.r1219Bot(m2).includes('첫 경기 1시간쯤 전에'),'post not yet made');
// R1220: calm 🔥 box when nothing moved
const st3={r1219:{games:{'a|b':{t:1,h:[[1,1.6,2.4,-1.5,2.2,1.7,6,1.9,1.9],[2,1.6,2.4,-1.5,2.2,1.7,6,1.9,1.9]]}}},r841:{posts:[]}};
const C3=new Function('state',"const R1219H={on:true};const R1228={on:false};const r560N=x=>String(x);const r983Esc=v=>String(v==null?'':v);"+['r1219G','r1219Mk','r1219Pk','r1219Fav','r1219Steam','r1219Top'].map(grab).join('')+';return r1219Top;')(st3);
assert(C3({home:'a',away:'b'}).includes('🔥 배당급변</em><b>없음'),'calm box');
const Calm=new Function('rows',"const R1219H={on:true};const r983Esc=v=>String(v);function r1085Rows(){return rows;}"+grab('r1219Calm')+';return r1219Calm;');
assert(Calm({M:[{ch:[{}]}]})({}).includes('베트맨 돈 쏠림 없음')&&Calm({M:[{ch:[{pp:.5}]}]})({}).includes('피나클·베트맨'),'betman calm box');
console.log('r1219 ok');})().catch(e=>{console.error(e);process.exit(1);});
