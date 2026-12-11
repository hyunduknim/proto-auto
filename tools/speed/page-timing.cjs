// R1126c: opens the live site in a phone-sized Chrome with the CPU slowed 4x (like a mid-range phone) and times
// how long the first screen takes and how long one data refresh (download + read + redraw) takes. Read-only: GET only.
const {chromium}=require('playwright-core');
const URL0=process.env.SITE||'https://protonumber.mystyle276.workers.dev/';
(async()=>{const b=await chromium.launch({channel:'chrome'});const ctx=await b.newContext({viewport:{width:390,height:844},userAgent:'Mozilla/5.0 (Linux; Android 14) speed-check'});const p=await ctx.newPage();
const cdp=await ctx.newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
const out={};const t0=Date.now();await p.goto(URL0,{waitUntil:'domcontentloaded'});out.htmlMs=Date.now()-t0;
await p.waitForFunction(()=>document.querySelectorAll('#list article').length>0||document.querySelector('#list .empty'),null,{timeout:120000});out.firstCardsMs=Date.now()-t0;
out.refresh=await p.evaluate(async()=>{const T=[];for(let i=0;i<3;i++){const a=performance.now();const res=await fetch('/api/state',{cache:'no-store'});const txt=await res.text();const b=performance.now();const s=JSON.parse(txt);const c=performance.now();render(s);const d=performance.now();T.push({download:Math.round(b-a),read:Math.round(c-b),redraw:Math.round(d-c),kb:Math.round(txt.length/1024)});await new Promise(r=>setTimeout(r,500));}return T;});
out.longTasks=await p.evaluate(()=>new Promise(res=>{const L=[];try{new PerformanceObserver(l=>{for(const e of l.getEntries())L.push(Math.round(e.duration));}).observe({type:'longtask',buffered:true});}catch(_){}setTimeout(()=>res({count:L.length,totalMs:L.reduce((a,b)=>a+b,0),max:Math.max(0,...L)}),20000);}));
const views={};for(const v of (process.env.VIEWS||'').split(/\s+/).filter(Boolean)){views[v]=await p.evaluate(async v=>{const a=performance.now();try{setView(v);}catch(e){return 'err '+e.message;}await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));return Math.round(performance.now()-a);},v);}out.views=views;
console.log('TIMING '+JSON.stringify(out));await b.close();})().catch(e=>{console.error(e);process.exit(1)});
