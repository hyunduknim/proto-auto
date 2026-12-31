// R1320: the live board is served from the small cache, refreshed by each push, and never waits for the busy main object
const fs=require('fs'),path=require('path'),assert=require('assert');const s=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
const i=s.indexOf('async function r958Cached('),j=s.indexOf('/* R564F:',i);const code=s.slice(i,j);
(async()=>{let box={body:'new',etag:'b',at:Date.now(),ct:'x'},pulls=0;const R958={'/api/live':{body:'old',etag:'a',at:Date.now()-9000,ct:'x'}};
const f=new Function('R958','r958BoxGet','r958Refresh','r564Fwd',code+';return r958Cached')(R958,async()=>box,async()=>{pulls++;return new Promise(()=>{});},x=>x);
const q=new Request('http://x/api/live');let r=await f(q,{},{waitUntil(){}},{},'/api/live');assert.strictEqual(await r.text(),'new');assert.strictEqual(pulls,0);
box=null;R958['/api/live'].at=Date.now()-30000;R958['/api/live'].busy=0;r=await f(q,{},{waitUntil(){}},{},'/api/live');assert.strictEqual(await r.text(),'new');assert.strictEqual(pulls,1,'an old board is refreshed behind the answer');
assert(s.includes("fetch('/api/live',{cache:'no-store',signal:ac0.signal})")&&s.includes("req.method==='POST'&&u.pathname==='/api/live-push'"));console.log('r1320 ok');process.exit(0);})();
