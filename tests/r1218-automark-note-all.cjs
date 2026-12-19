// R1218 (owner 12/19 "요거 경기력분석 전종목에 다 만들어줘"): the 🎯 자동마킹 비교 box shows for every sport; only soccer recommends 자동마킹
const fs=require('fs'),path=require('path'),assert=require('assert');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
function grab(name){const i=src.lastIndexOf('function '+name+'(');assert(i>=0,name);let d=0,j=src.indexOf('{',i);for(let k=j;k<src.length;k++){if(src[k]==='{')d++;else if(src[k]==='}'){d--;if(!d)return src.slice(i,k+1);}}}
const f=new Function('const R1216={on:true};const e=s=>String(s);const r560N=x=>String(x);'+grab('r1216Lab')+grab('r1216Note')+';return r1216Note;')();
const K={x:{f:'MONEYLINE',ln:null},c:{l:'승'}};
const bb={sport:'농구',home:'KCC',away:'모비스',market:'승',marketFamily:'MONEYLINE',pick:'패'};
let h=f(bb,K);assert(h.includes('자동마킹은')&&h.includes('모비스 승')&&h.includes('둘 다 참고')&&!h.includes('자동마킹 쪽을 추천'),'basketball differs');
h=f(Object.assign({},bb,{pick:'승'}),K);assert(h.includes('두 분석이 일치'),'basketball same');
h=f(Object.assign({},bb,{sport:'배구'}),K);assert(h.includes('자동마킹은')&&h.includes('참고용'),'volleyball both lines');
h=f(Object.assign({},bb,{sport:'축구'}),K);assert(h.includes('자동마킹 쪽을 추천'),'soccer unchanged');
h=f(Object.assign({},bb,{market:'미선정'}),K);assert(h.includes('자동마킹은 이 경기를 고르지 않았습니다'),'no auto pick -> says so');h=f(bb,null);assert(h.includes('자동마킹은')&&h.includes('모비스 승')&&h.includes('나오면'),'no star pick yet');
console.log('r1218 ok');
