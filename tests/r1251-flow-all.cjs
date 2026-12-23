// R1251 (형님 12/22 01:35 "마이너스 핸디캡이면 마핸 플러스 핸디캡이면 플핸 … 전 종목 배당흐름 … 일반승 핸디캡 언오버 전부 다"): handicap words + all-sport 📈 배당흐름
const fs=require('fs'),path=require('path'),assert=require('assert'),cp=require('child_process');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
const a=src.indexOf('const INDEX=`');let i=a+13;while(true){const c=src[i];if(c==='\\'){i+=2;continue}if(c==='`')break;i++}
const H=new Function('return '+src.slice(a+12,i+1))();const js=/<script>([\s\S]*?)<\/script>/.exec(H)[1];
const fn=n=>{const k=js.indexOf('function '+n+'(');assert(k>=0,n);let d=0,j=js.indexOf('{',k);for(;j<js.length;j++){if(js[j]==='{')d++;else if(js[j]==='}'){d--;if(!d)break;}}return js.slice(k,j+1);};
const b0=js.indexOf('function r1251On()'),b1=js.indexOf('const r1251Old=r983FlowRender;');assert(b0>0&&b1>b0,'block');
const code=['r485FlowData','r1006When','r983Esc'].map(fn).join('\n')+'\n'+js.slice(b0,b1)+'\nreturn {r1251Hc,r1251Lab,r1251Ctx,r1251Render,setState:s=>{state=s},r1287Src:v=>{r1287Src=v}};';
let state=null;const doc={getElementById:()=>({}),createElement:()=>({}),head:{appendChild(){}}};
const now=Date.now(),iso=t=>new Date(t).toISOString(),kd=t=>new Date(t+9*3600e3).toISOString();
const M=new Function('document','r560N','r474FlowHtml','r983Games','r1219Pk','R1181b','r1181Ok','state',code.replace('let r1251Sp','var r1251Sp'))(doc,x=>x,()=>'',()=>state.markingGames,()=>null,{on:false},()=>true,null);
// words
assert.strictEqual(M.r1251Hc('토론토',1.5),'토론토 플핸 +1.5');assert.strictEqual(M.r1251Hc('워싱턴',-1.5),'워싱턴 마핸 -1.5');
assert.strictEqual(M.r1251Lab('HANDICAP','승',-2.5,'클리블랜드','뉴욕'),'클리블랜드 마핸 -2.5');assert.strictEqual(M.r1251Lab('HANDICAP','패',-2.5,'클리블랜드','뉴욕'),'뉴욕 플핸 +2.5');
assert.strictEqual(M.r1251Lab('MONEYLINE','승',null,'a','b'),'승');
const em={tagName:'EM',textContent:'핸디 +1.5'},node={parentNode:{previousElementSibling:em}};
assert.strictEqual(M.r1251Ctx(node,'샬럿 +1.5 — 예상 1점 차라 반반'),'샬럿 플핸 +1.5 — 예상 1점 차라 반반');
assert.strictEqual(M.r1251Ctx(node,'워싱턴 -1.5 비추 — 2골 차 35% 정도'),'워싱턴 마핸 -1.5 비추 — 2골 차 35% 정도');
assert.strictEqual(M.r1251Ctx(node,'마핸 -1 3.20은 두 골 차 필요해 비추'),'마핸 -1 3.20은 두 골 차 필요해 비추');
assert.strictEqual(M.r1251Ctx(node,'⭐ 애스턴 빌라 플핸 +1 — 위 결론 쪽'),'⭐ 애스턴 빌라 플핸 +1 — 위 결론 쪽');
assert.strictEqual(M.r1251Ctx({parentNode:{previousElementSibling:{tagName:'EM',textContent:'언오버 6.5'}}},'토론토 +1.5'),'토론토 +1.5');
// menu: soccer + 국내농구 (no movement) + hockey
const row=(no,f,ln,ch,hist)=>({no,gmTs:'g1',marketFamily:f,line:ln,choices:ch.map(([label,odds])=>({label,odds})),oddsFetchedAt:iso(now-60000),precision:{observedAt:iso(now-60000),history:hist||[]}});
const t1=now+3*3600e3,z1=kd(t1);
const soc={gmTs:'g1',no:'1',sport:'축구',league:'EPL',home:'첼시',away:'애스턴 빌라',date:z1.slice(0,10),time:z1.slice(11,16),market:'핸디',marketFamily:'HANDICAP',pick:'패',line:-1,
 marketRows:[row('1','HANDICAP',-1,[['승',3.4],['무',3.6],['패',1.73]],[{at:iso(now-7200e3),prices:[{label:'승',odds:3.45},{label:'무',odds:3.75},{label:'패',odds:1.69}]}]),row('2','MONEYLINE',null,[['승',1.91],['무',3.5],['패',2.95]]),row('3','TOTAL',3.5,[['언더',1.51],['오버',2.3]])]};
const kbl={gmTs:'g1',no:'9',sport:'농구',league:'KBL',home:'정관장',away:'KCC',date:z1.slice(0,10),time:z1.slice(11,16),marketRows:[row('9','HANDICAP',1.5,[['승',1.8],['패',1.75]])]};
const tH=now+5*3600e3;
state={markingGames:[soc,kbl],r977:{},r1219:{games:{'토론토|워싱턴':{t:tH,h:[[Math.round((now-3600e3)/60000),2.2,1.69,1.5,1.52,2.5,6.5,1.95,1.9],[Math.round(now/60000),2.25,1.68,1.5,1.53,2.45,6.5,1.96,1.9]]}}},r1049:{}};
M.setState(state);const el={innerHTML:''};M.r1251Render(el);let h=el.innerHTML;/* R1287: hockey sits on the 🌍 피나클 page */assert(!h.includes('🏒')&&!h.includes('<svg'));M.r1287Src('P');M.r1251Render(el);assert(!el.innerHTML.includes('정관장'));h+=el.innerHTML;
assert(h.includes('애스턴 빌라 플핸 +1')&&h.includes('첼시 마핸 -1'),'soccer handicap words');
assert(h.includes('★ 애스턴 빌라 플핸 +1'),'our pick starred');
assert(h.includes('일반승')&&h.includes('언오버 3.5')&&h.includes('핸디캡 -1 (홈 기준)'),'all three markets');
assert(h.includes('정관장 플핸 +1.5')&&h.includes('KCC 마핸 -1.5')&&h.includes('아직 안 움직임'),'국내농구 shown without movement');
assert(h.includes('토론토 플핸 +1.5')&&h.includes('워싱턴 마핸 -1.5')&&h.includes('오버 6.5'),'hockey from Pinnacle');
assert(h.includes('🔔 바뀐 베트맨 배당 1번')&&/1[.]69 → <b>1[.]73<.b><i class=.up.>▲/.test(h),'change list');
assert(h.includes('🏒')&&h.includes('⚽')&&h.includes('🏀'),'sport buttons');
assert(!/>승</.test(h.split('핸디캡 -1 (홈 기준)')[1].split('r1251N')[0]),'no bare 승 column under handicap');
fs.writeFileSync('/tmp/r1251t/out.html','<meta charset=utf8><body style="background:#000;color:#eee">'+h);
// 🏀 농구 menu and 🎯 자동마킹 line on cards
{const f=new Function('r1251On','r1251Hc',fn('r1205Pk')+';return r1205Pk;')(()=>true,M.r1251Hc);assert.deepStrictEqual(f({fam:'HANDICAP',pick:'패',line:-2.5,home:'클리블랜드',away:'뉴욕 닉스'}),['핸디','뉴욕 닉스 플핸 +2.5']);assert.deepStrictEqual(f({fam:'HANDICAP',pick:'패',line:8.5,home:'클리퍼스',away:'덴버'}),['핸디','덴버 마핸 -8.5']);}
{const f=new Function('r1251On','r1251Hc','r560N',fn('r1216Lab')+';return r1216Lab;')(()=>true,M.r1251Hc,x=>x);assert.strictEqual(f({marketFamily:'HANDICAP',pick:'승',line:1.5,home:'샬럿',away:'필라'}),'샬럿 플핸 +1.5');}
// the block sits outside r983FlowRender's body (R1251b)
assert(js.indexOf('function r1251On()')>js.indexOf("하나씩 생깁니다</div>');}"),'block after r983FlowRender');
// switch
assert(js.includes('function r1251On(){return true;}'));
console.log('ok');
