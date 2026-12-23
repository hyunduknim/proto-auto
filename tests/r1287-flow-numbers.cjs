// R1287: 배당흐름 숫자·화살표 + 베트맨/피나클 따로
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
{const a=s.indexOf('function r1287Hist('),b=s.indexOf('function r1287Pub(',a);const f=new Function(s.slice(a,b)+';return r1287Hist;')();
const ml=[['bet365',9,9,9],['pinnacle',1.9,3.4,4]],tot=[['pinnacle',2.5,1.8,2.05]],hc=[['pinnacle',-0.5,1.9,1.98]];let h=f([],ml,tot,hc,60000);
assert.deepEqual(h,[[1,1.9,4,-0.5,1.9,1.98,2.5,2.05,1.8,3.4]]);assert.equal(f(h,ml,tot,hc,120000).length,1,'same odds, no new row');
h=f(h,[['pinnacle',1.85,3.4,4.2]],tot,hc,180000);assert.equal(h.length,2);assert.equal(h[1][0],3);assert.deepEqual(f(h,[],[],[],1),h);}
{const a=s.indexOf('const R1287={on:true};'),b=s.indexOf('/* one market block',a),B=s.slice(a,b);assert.ok(a>0&&!B.includes('`')&&!B.includes('\\')&&!B.includes('${'));
const n=Date.now(),F=new Function('r983Esc','r560N','state','r1251Blk','r1251Mk','r1251Hc','r1251Name','r1251SpOf','r1251Ico',B+';return {r1287Chips,r1287Pin};');
const st={r1287:{'1|가|나':{at:Math.round(n/60000),h:[[1,1.9,2,-3,1.9,1.95,220,1.9,1.95,null],[2,1.8,2.1,-3.5,1.92,1.93,220,1.85,2,null]]}}};
const got=[],X=F(x=>x,x=>x,st,(src,d,rows,pk)=>{got.push([d,rows.length,pk]);return 'B';},'ALL',(t,l)=>t+' '+l,(f,l)=>f+l,x=>x,()=>'');
const c=X.r1287Chips(['a','b','c'],[{t:n-7e6,v:[2,3,1.5]},{t:n-6e6,v:[2.2,3,1.4]},{t:n-6e4,v:[2.1,3,1.4]}],0);
assert.ok(c.includes('2.10<i class="dn">▼')&&c.includes('+0.10')&&c.includes('변동 없음')&&c.includes('1.40<i class="dn">▼')&&(c.match(/방금/g)||[]).length===1&&c.includes('★ a'));
const m={gmTs:'1',home:'가',away:'나',date:'2026-12-24',time:'09:00',sport:'농구'};const h=X.r1287Pin(m,[{market:'x',marketFamily:'HANDICAP',pick:'패'}]);
assert.ok(h.includes('기준점 이동 -3 → -3.5'));assert.deepEqual(got.map(g=>g[2]),[-1,1,-1]);assert.deepEqual(got[1][0],['가 -3.5','나 3.5']);assert.equal(X.r1287Pin({...m,home:'다'},[]),'');}
console.log('r1287 ok');
