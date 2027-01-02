// R1502: leagues show from their first game while the record is young.
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(require('path').join(__dirname,'..','자동마킹.js'),'utf8');
const i=s.indexOf('const L=(lg.list||[]).filter(x=>x.n>=8)'),seg=s.slice(i,s.indexOf("h+=sec('data758'",i));
const f=new Function('lg','sec','r721Bar','let h="";'+seg+'return h;');const sec=(k,t,b)=>t+b,bar=(n,h,t)=>'['+n+' '+h+'/'+t+']';
let h=f({list:[{league:'NBA',n:3,hits:2,misses:1,hitPct:66},{league:'챔',n:8,hits:6,misses:2,hitPct:75}]},sec,bar);assert(h.indexOf('[챔 6/8]')<h.indexOf('[NBA 2/3]')&&!h.includes('약한 리그'));
h=f({list:Array.from({length:8},(_,i)=>({league:'L'+i,n:9,hits:5,misses:4,hitPct:55}))},sec,bar);assert(h.includes('약한 리그'));console.log('r1502 ok');
