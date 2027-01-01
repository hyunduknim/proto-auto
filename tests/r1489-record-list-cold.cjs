// R1489: the "지금까지 모든 경기" list must not come back empty when the server has just woken up, and an empty answer is not kept.
const fs=require('fs'),assert=require('assert');const src=fs.readFileSync(require('path').join(__dirname,'..','자동마킹.js'),'utf8');
assert(src.includes('r1459Ana(MEM.state||await loadState(env)||{})'));
const a=src.indexOf('function r1131Load(){'),b=src.indexOf('\n',a);
(async()=>{let n=0;const el={innerHTML:''};const ans=[{a:[],b:[]},{a:[{x:1}],b:[]}];
const F=new Function('fetch','$','r1131List','r1360Put','setTimeout','let r1131D=null,r1131Ld=false;'+src.slice(a,b)+';return {r1131Load,D:()=>r1131D};')(()=>Promise.resolve({json:()=>Promise.resolve(ans[Math.min(n++,1)])}),()=>el,()=>'LIST',()=>{},f=>f());
F.r1131Load();await new Promise(z=>setTimeout(z,30));assert.strictEqual(n,2);assert.strictEqual(F.D().a.length,1);assert(F.D().at>0);assert.strictEqual(el.innerHTML,'LIST');
F.r1131Load();await new Promise(z=>setTimeout(z,30));assert.strictEqual(n,2);console.log('r1489 ok');})().catch(e=>{console.error(e);process.exit(1)});
