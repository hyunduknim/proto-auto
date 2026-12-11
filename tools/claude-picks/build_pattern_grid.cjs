// R1127 (owner 12/11 23:14 "배당패턴에 과거경기 많이 채워줘 100경기이상"): builds the soccer past-game grid for the 📉 배당패턴 tab from
// football-data.co.uk (2021-26, 19 leagues). Betman-like prices are simulated from the market average with the Betman-sized cut (same as R992/R1116).
// Output: pattern-grid.json = { ml: {"h20,a20": [gd -5..+5 (11), goals 0..8+ (9)]}, ou: {"u20": [goals 0..8+ (9)]}, n }
const fs=require('fs');
const LEAGUES=['E0','E1','E2','E3','EC','SP1','SP2','I1','I2','D1','D2','F1','F2','N1','P1','B1','T1','G1','SC0','SC1','SC2','SC3'],SEASONS=['2021','2122','2223','2324','2425','2526'];
const CUT=.86,bet=o=>Math.floor((1+(o-1)*CUT)*100)/100,q=o=>Math.round(o*20);
function csv(t){const L=t.replace(/\r/g,'').replace(/^﻿/,'').split('\n').filter(Boolean);const h=L[0].split(',');return L.slice(1).map(r=>{const c=r.split(',');const o={};h.forEach((k,i)=>o[k]=c[i]);return o;});}
(async()=>{const ml={},ou={};let n=0;
 for(const s of SEASONS)for(const l of LEAGUES){let rows=[];try{const r=await fetch('https://www.football-data.co.uk/mmz4281/'+s+'/'+l+'.csv');if(!r.ok)continue;rows=csv(await r.text());}catch(_){continue;}
  for(const x of rows){if(x.FTHG===''||x.FTHG==null)continue;const hg=+x.FTHG,ag=+x.FTAG;if(!Number.isFinite(hg)||!Number.isFinite(ag))continue;
   const v=k=>{const z=+x[k];return z>1?z:null;};const aH=v('AvgH')||v('BbAvH'),aA=v('AvgA')||v('BbAvA'),aU=v('Avg<2.5')||v('BbAv<2.5');
   const gd=Math.max(-5,Math.min(5,hg-ag))+5,tg=Math.min(8,hg+ag);
   if(aH&&aA){const k=q(bet(aH))+','+q(bet(aA));const c=ml[k]||(ml[k]=new Array(20).fill(0));c[gd]++;c[11+tg]++;n++;}
   if(aU){const k=String(q(bet(aU)));const c=ou[k]||(ou[k]=new Array(9).fill(0));c[tg]++;}}}
 fs.writeFileSync('pattern-grid.json',JSON.stringify({n,ml,ou}));{const b=require('zlib').gzipSync(fs.readFileSync('pattern-grid.json')).toString('base64');for(let i=0;i<b.length;i+=4000)console.log('GRID'+String(i/4000).padStart(3,'0')+' '+b.slice(i,i+4000));}console.log('REPORT games',n,'mlCells',Object.keys(ml).length,'ouCells',Object.keys(ou).length,'bytes',fs.statSync('pattern-grid.json').size);})();
