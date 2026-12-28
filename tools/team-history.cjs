const fs=require('fs');const [,,file,a,b]=process.argv;
const src=fs.readFileSync(__dirname+'/odds-history.cjs','utf8');const zz=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const get=eval(src.slice(src.indexOf('const zz='),src.indexOf('function sport(x)')).replace(/const (zz|H|get0|get)=/g,'var $1=')+';get');
for(const ts of [260060,260152]){const d=await get(ts);const R=d.detlBody;console.log(ts,R.length,JSON.stringify(R[0]));const c={};for(const x of R){const k=[x.BETTYP_TYP_ID,x.BETTYP_NM].join('/');(c[k]=c[k]||[]).push([x.LEAG_CD_NM,x.MCH_DTM,x.HOME_TEAM,x.AWAY_TEAM,x.WIN_HANDI,x.ODDS_WIN,x.ODDS_DRAW,x.ODDS_LOSE,x.GAME_RESULT,x.MCH_SCORE].join(' ; '));}for(const k in c)console.log('T',k,c[k].length,'\n   '+c[k].slice(0,4).join('\n   '));await zz(1500);}})();
