// R1494: BEST shows a game for 24 hours after its start; the server count is untouched.
const fs=require('fs'),assert=require('assert');const src=fs.readFileSync(require('path').join(__dirname,'..','자동마킹.js'),'utf8');
const a=src.indexOf('const R1494={on:true'),b=src.indexOf('\nfunction ',src.indexOf('function r1463List(',a)+10),N=1e12,H=3600e3;
const mk=L=>new Function('R1465C','state','r1463All','r1465Parts','R1463','R1477','r1465Day','r1465Now',src.slice(a,b)+';return r1463List;')({on:true},{r1465:{L,O:[]}},()=>[],()=>[['y|n','새벽','',N-30*H,N-20*H,true],['t|n','오늘','',N-5*H,N+H,false]],{n:5},{on:false},()=>'x',()=>N);
const e=(k,sl,h)=>({k,sl,t:N-h*H,p:.6,h:k,a:'z',st:'hit'});const P=mk([e('old','y|n',25),e('new','y|n',23),e('now','t|n',1)])(N);
assert.deepStrictEqual(P.flatMap(x=>x.rows.map(r=>r.e.k)).sort(),['new','now']);assert.strictEqual(mk([e('old','y|n',25)])(N).some(x=>x.id==='y|n'),false,'an emptied part is not shown');
assert(!/function r1465Pub[^\n]*R1494/.test(src));console.log('r1494 ok');
