// draw study (branch only, read-only): Betman's finished soccer 승무패/핸디캡 triples with the result, one shard of the rounds
const fs=require('fs');const {sport,get,zz}=require('./odds-history.cjs');const [,,a,b,f]=process.argv;const out=[];
(async()=>{for(let ts=+a;ts<=+b;ts++){let d;try{d=await get(ts);}catch(e){console.log(ts,String(e.message).slice(0,60));continue;}
for(const x of (Array.isArray(d.detlBody)?d.detlBody:[])){const n=String(x.BETTYP_NM||''),t=String(x.BETTYP_TYP_ID),g=String(x.GAME_RESULT),o=[x.ODDS_WIN,x.ODDS_DRAW,x.ODDS_LOSE].map(Number);if(sport(x)!=='축구'||/전반|홀짝|SUM|승[0-9]패/.test(n)||!['0','1','2'].includes(g)||!o.every(v=>v>1))continue;out.push([ts,'20'+String(x.MCH_DTM||'').slice(0,8).replace(/[.]/g,'-'),String(x.MCH_DTM||'').slice(-5),String(x.LEAG_CD_NM||'').split(':').pop().trim(),Number(x.WIN_HANDI)||0,...o,+g,x.HOME_TEAM,x.AWAY_TEAM]);}await zz(900);}
fs.writeFileSync(f,JSON.stringify(out));console.log('ROWS',out.length);process.exit(0);})();
