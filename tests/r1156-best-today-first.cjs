const fs=require('fs');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const a=s.indexOf('const R1156={on:true};'),b=s.indexOf('\n',a);
const f=new Function(s.slice(a,b)+';return r1156Day;')();
const today=new Date(Date.now()+9*3600e3).toISOString().slice(0,10);
const tom=new Date(Date.now()+33*3600e3).toISOString().slice(0,10);
const R=[{m:{date:tom},f:.7},{m:{date:today},f:.6},{m:{date:tom},f:.65},{m:{date:today},f:.62}];
R.sort((x,y)=>(f(x.m)-f(y.m))||y.f-x.f);
const got=R.map(x=>(x.m.date===today?'T':'M')+x.f).join(',');
if(got!=='T0.62,T0.6,M0.7,M0.65'){console.error('bad',got);process.exit(1);}
if(!/r1156Day\(a\.m\)-r1156Day\(b\.m\)\)\|\|\(a\.g===b\.g/.test(s)){console.error('r1116Best not sorted');process.exit(1);}
console.log('ok',got);
