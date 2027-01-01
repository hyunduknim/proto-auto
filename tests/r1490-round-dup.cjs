// R1490: a mark settled in two rounds counts once; one settled after its round closed is counted.
const fs=require('fs'),assert=require('assert');const src=fs.readFileSync(require('path').join(__dirname,'..','자동마킹.js'),'utf8');
const a=src.indexOf('const R1490={on:true}'),b=src.indexOf('function r1490No(',a),line=src.slice(b,src.indexOf('\n',b));assert(!/function r1459In[^\n]*R1490D/.test(src));
const row=(gmTs,no,home,f,line,pick,odds,ps,hit=true,t='13:00')=>({gmTs,no,date:'2027-01-01',time:t,home,away:'X',marketFamily:f,line,pick,odds,ps,hit,displayGrade:'일반',league:'A'});
const M=new Function('R1459','r1459Gm','r1459New','R557',src.slice(a,b)+line+';return {find:r1490Find,sub:r1490Sub,rows:r1490Rows,no:r1490No,set:d=>{R1490D=d;}};')({gm:270001},g=>Number(g)||0,()=>true,{buckets:[[0,.55,'a'],[.55,.6,'b'],[.6,1,'c']]});
const L=[row('270002',753,'오클','TOTAL',3.5,'언더',1.53,.571),row('270001',753,'오클','TOTAL',3.5,'언더',1.53,.571),row('270001',735,'새크','MONEYLINE',null,'패',1.42,.603)];
const D=M.find({settlementLedger:L});assert.deepStrictEqual([...D],['270001:753']);M.set(D);assert(!M.no(L[1])&&M.no(L[0])&&M.no(L[2]));
assert.strictEqual(M.find({settlementLedger:[L[0],{...L[1],pick:'오버'}]}).size,0,'another pick is another mark');
const C={prob:{b:{n:2,hits:2,sumP:1.142}},grade:{'일반':{n:2,hits:2,sumP:1.142}},family:{'언더오버':{n:2,hits:2,sumP:1.142}},league:{A:{n:2,hits:2,sumP:1.142}},roi:{'일반':{n:2,ret:1.06,sumOdds:3.06}}};M.sub(C,L[1]);assert.strictEqual(C.grade['일반'].n,1);assert.strictEqual(C.grade['일반'].hits,1);assert(Math.abs(C.roi['일반'].ret-.53)<1e-9);
assert.strictEqual(M.rows({settlementLedger:L,markets:[{gmTs:'270002',no:753}]}).length,1,'only 새크 is added');console.log('r1490 ok');
