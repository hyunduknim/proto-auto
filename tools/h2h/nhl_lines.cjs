// R1497 (2027-01-02): closing 핸디 and 언오버 lines of this season's finished NHL games, for hockey in 📋 팀 성적표. Betman sells no hockey, so the lines are those ESPN keeps for each game.
// usage: node tools/h2h/nhl_lines.cjs <nhl.json> — adds O {"<start in minutes>|<home team>": [home 핸디 line, 언오버 line]} to the file tools/h2h/nhl.cjs wrote. Only games without a line yet are asked for; a failure leaves the file as it is.
const fs=require('fs'),path=require('path');const zz=ms=>new Promise(r=>setTimeout(r,ms));
const num=v=>v==null||v===''||!isFinite(Number(v))?null:Number(v);
// one answer of ESPN's odds page → [home line, total]; the closing number first, the listed one when there is none. A line that is not a real one (0, whole goals under 1, far out) is left out.
exports.line=j=>{let h=null,t=null;const L=(j&&j.items||[]).filter(x=>x&&x.provider&&!/live/i.test(x.provider.name||''));L.sort((a,b)=>(/draft/i.test(b.provider.name)?1:0)-(/draft/i.test(a.provider.name)?1:0));
for(const x of L){if(h==null){const c=num(x.homeTeamOdds&&x.homeTeamOdds.close&&x.homeTeamOdds.close.pointSpread&&x.homeTeamOdds.close.pointSpread.american),s=num(x.spread),v=c!=null?c:s;if(v!=null&&Math.abs(v)>=1&&Math.abs(v)<=3.5)h=v;}
if(t==null){const c=num(String(x.close&&x.close.total&&x.close.total.american||'').replace(/^[ou]/i,'')),v=c!=null?c:num(x.overUnder);if(v!=null&&v>=4&&v<=9.5)t=v;}}return h==null&&t==null?null:[h,t];};
if(require.main===module)(async()=>{const file=process.argv[2],J=JSON.parse(fs.readFileSync(file,'utf8')),O=J.O||{};
const src=fs.readFileSync(path.join(__dirname,'..','..','자동마킹.js'),'utf8'),KR=Function('return '+/const R841KR=(\{[^}]*\})/.exec(src)[1])(),nm=x=>/^Utah /.test(x)?'유타':KR[x];
const get=async u=>{for(let i=0;;i++)try{const r=await fetch(u,{signal:AbortSignal.timeout(15000)});if(r.status===404)return null;if(!r.ok)throw Error('HTTP '+r.status);return await r.json();}catch(e){if(i>2)throw e;await zz(1500*(i+1));}};
const pool=async(A,n,f)=>{let i=0;await Promise.all(Array.from({length:n},async()=>{while(i<A.length)await f(A[i++]);}));};
const n=new Date(),y=n.getUTCMonth()>=7?n.getUTCFullYear():n.getUTCFullYear()-1,lo=Date.UTC(y,7,1)/6e4;for(const k in O)if(Number(k.split('|')[0])<lo)delete O[k];
const key=g=>g[0]+'|'+J.T[g[1]],W=J.G.filter(g=>g[0]>=lo&&g.length>3&&!O[key(g)]),days=new Map();
for(const g of W){const d=new Date(g[0]*6e4-8*3600e3).toISOString().slice(0,10).replace(/-/g,'');/* the American day */if(!days.has(d))days.set(d,[]);days.get(d).push(g);}
let miss=0,fail=0;const Q=[];await pool([...days],6,async([d,L])=>{let j;try{j=await get('https://site.api.espn.com/apis/site/v2/sports/hockey/nhl/scoreboard?limit=50&dates='+d);}catch(e){fail+=L.length;return;}
for(const g of L){const e=(j&&j.events||[]).find(e=>{const C=e.competitions&&e.competitions[0]&&e.competitions[0].competitors||[],q=s=>nm(((C.find(x=>x.homeAway===s)||{}).team||{}).displayName||'');return q('home')===J.T[g[1]]&&q('away')===J.T[g[2]]&&Math.abs(Date.parse(e.date)/6e4-g[0])<720;});if(e)Q.push([g,e.id]);else miss++;}});
const pv={};let fv=[0,0];await pool(Q,8,async([g,id])=>{let j;try{j=await get('https://sports.core.api.espn.com/v2/sports/hockey/leagues/nhl/events/'+id+'/competitions/'+id+'/odds?limit=20');}catch(e){fail++;return;}
const v=exports.line(j);if(!v){miss++;return;}O[key(g)]=v;for(const x of j.items||[])if(x.provider)pv[x.provider.name]=(pv[x.provider.name]||0)+1;const x=(j.items||[]).find(x=>x.homeTeamOdds&&x.homeTeamOdds.moneyLine!=null&&x.awayTeamOdds);if(x&&v[0]!=null)fv[(x.homeTeamOdds.moneyLine<x.awayTeamOdds.moneyLine)===(v[0]<0)?0:1]++;if(process.env.SHOW&&Object.keys(O).length<=4)console.log('SAMPLE',JSON.stringify(j.items).slice(0,1800));});
J.O=O;fs.writeFileSync(file,JSON.stringify(J));const A=Object.values(O),c={};for(const v of A){const k=v.join(' / ');c[k]=(c[k]||0)+1;}
console.log('NHL lines',A.length,'of',J.G.filter(g=>g[0]>=lo&&g.length>3).length,'asked',W.length,'none',miss,'failed',fail,'favourite gives the goals',fv.join(' : '),JSON.stringify(pv),JSON.stringify(c));})().catch(e=>{console.error('NHL lines',e);process.exit(1);});
