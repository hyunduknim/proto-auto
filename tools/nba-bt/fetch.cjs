// R1204 backtest data: past NBA games with ESPN closing odds (moneyline, spread, total) and final scores. Read-only, writes out/nba.json.
const fs=require('fs');
const SEASONS=[['2023-10-24','2024-04-14'],['2024-10-22','2025-04-13'],['2025-10-21','2026-04-12'],['2026-10-20','2026-12-17']];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function get(u,tries=4){for(let i=0;i<tries;i++){try{const r=await fetch(u,{headers:{accept:'application/json','user-agent':'Mozilla/5.0'}});if(r.ok)return await r.json();if(r.status===404)return null;}catch(_){}await sleep(800*(i+1));}return null;}
function days(a,b){const o=[];for(let t=Date.parse(a+'T12:00:00Z');t<=Date.parse(b+'T12:00:00Z');t+=864e5)o.push(new Date(t).toISOString().slice(0,10).replace(/-/g,''));return o;}
async function pool(items,n,fn){const out=[];let i=0;await Promise.all(Array.from({length:n},async()=>{while(i<items.length){const k=i++;out[k]=await fn(items[k],k);}}));return out;}
const ml=v=>{v=Number(v);if(!isFinite(v)||v===0)return null;return v<0?-v/(-v+100):100/(v+100);};
(async()=>{const games=[];
for(const [a,b] of SEASONS){const ds=days(a,b);const sb=await pool(ds,8,d=>get('https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard?dates='+d+'&limit=50'));
sb.forEach((j,k)=>{for(const ev of j?.events||[]){const c=ev.competitions?.[0];if(!c||!ev.status?.type?.completed)continue;if(c.type&&c.type.abbreviation&&!['STD','RS'].includes(c.type.abbreviation)&&c.type.id!=='1')continue;const H=c.competitors.find(x=>x.homeAway==='home'),A=c.competitors.find(x=>x.homeAway==='away');if(!H||!A)continue;games.push({id:ev.id,d:ds[k],t:ev.date,h:H.team.abbreviation,a:A.team.abbreviation,hs:Number(H.score),as:Number(A.score),ty:c.type?.abbreviation||'',neutral:!!c.neutralSite});}});console.log('season',a,'games so far',games.length);}
let got=0;
await pool(games,12,async(g,k)=>{const j=await get('https://sports.core.api.espn.com/v2/sports/basketball/leagues/nba/events/'+g.id+'/competitions/'+g.id+'/odds?limit=20');const items=[];for(let it of j?.items||[]){if(it&&it.$ref&&!it.provider)it=await get(it.$ref.replace('http://','https://'));if(it)items.push(it);}
const pick=items.find(x=>/draft/i.test(x.provider?.name||''))||items.find(x=>x.homeTeamOdds?.moneyLine!=null)||items[0];if(!pick)return;g.prov=pick.provider?.name||'';
const cl=pick.close||{};const hm=cl.homeTeamOdds?.moneyLine??pick.homeTeamOdds?.close?.moneyLine?.american??pick.homeTeamOdds?.moneyLine,am=cl.awayTeamOdds?.moneyLine??pick.awayTeamOdds?.close?.moneyLine?.american??pick.awayTeamOdds?.moneyLine;
const ph=ml(hm),pa=ml(am);if(ph&&pa){g.mlh=Number(hm);g.mla=Number(am);g.ph=ph/(ph+pa);}
let sp=pick.spread;const hsp=pick.homeTeamOdds?.close?.pointSpread?.american;if(hsp!=null&&isFinite(Number(hsp)))sp=Number(hsp);if(sp!=null&&isFinite(Number(sp)))g.sp=Number(sp);/* home line, negative = home favoured */
let ou=pick.overUnder;const cou=pick.close?.total?.american;if(cou!=null){const v=Number(String(cou).replace(/[ou]/i,''));if(isFinite(v))ou=v;}if(ou!=null&&isFinite(Number(ou)))g.ou=Number(ou);
if(k%500===0)console.log('odds',k);got++;});
console.log('games',games.length,'with odds',games.filter(g=>g.ph!=null).length,'spread',games.filter(g=>g.sp!=null).length,'total',games.filter(g=>g.ou!=null).length);
const prov={};for(const g of games)prov[g.prov||'-']=(prov[g.prov||'-']||0)+1;console.log('providers',JSON.stringify(prov));
fs.mkdirSync('out',{recursive:true});fs.writeFileSync('out/nba.json',JSON.stringify(games));
console.log('sample',JSON.stringify(games.slice(0,3)),JSON.stringify(games.slice(-2)));})();
