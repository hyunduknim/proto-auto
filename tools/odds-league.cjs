// R1407 study (read-only, branch only): Betman's finished rounds, every choice priced 1.25~1.70 with its league, kind, line and result.
const fs=require('fs');const {options,sport,get,zz}=require('./odds-history.cjs');const out=[];
(async()=>{const n=[];for(let t=260001;t<=260154;t++)n.push(t);let fail=0;for(const ts of n){let d;try{d=await get(ts);}catch(e){console.log(ts,'ERR',String(e.message).slice(0,80));if(++fail>4)break;continue;}
for(const x of (Array.isArray(d.detlBody)?d.detlBody:[]))for(const [k,o,h] of options(x))if(o>=1.25&&o<=1.7)out.push([ts,'20'+String(x.MCH_DTM||'').slice(0,8).replace(/[.]/g,'-'),sport(x),String(x.LEAG_CD_NM||'').split(':').pop().trim(),k,Number(x.WIN_HANDI)||0,o,h?1:0,x.HOME_TEAM,x.AWAY_TEAM]);await zz(1000);}
fs.writeFileSync('/tmp/league-odds.json',JSON.stringify(out));console.log('ROWS',out.length);})();
