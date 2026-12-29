// R1432 probe: raw finished rounds of older years (one request each ~1.1s), every field that is not empty. node tools/h2h/raw.cjs <out.ndjson> <from-to> [<from-to> …] newest first
const fs=require('fs');const [,,out,...R]=process.argv;process.argv.length=2;const {get,zz}=require('../odds-history.cjs');
(async()=>{let bad=0,n=0;const w=fs.createWriteStream(out);for(const r of R){const [a,b]=r.split('-').map(Number);let emp=0;for(let ts=b;ts>=a;ts--){let d;try{d=await get(ts);}catch(e){console.log(ts,'ERR',String(e.message).slice(0,80));if(++bad>=6)break;await zz(8000);continue;}bad=0;const L=Array.isArray(d.detlBody)?d.detlBody:[];if(!L.length){emp++;console.log(ts,'empty',Object.keys(d).join());}
const Q=L.map(x=>Object.fromEntries(Object.entries(x).filter(([k,v])=>v!=null&&v!==''))); if(L.length){n++;w.write(JSON.stringify([ts,Q])+'\n');if(n%25===1)console.log(ts,L.length,JSON.stringify(Q[0]));}await zz(900);}if(bad>=6)break;}
w.end(()=>console.log('DONE',n));})();
