// R1080: odds simulation (soccer Poisson fit, basketball normal, volleyball sets)
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const grab=n=>{const i=s.indexOf('function '+n+'(');const j=s.indexOf('\nfunction ',i+5);return s.slice(i,j);};
const src=['r1080Phi','r1080Inv','r1080Pois','r1080Grid','r1080Base','r1080Sim'].map(grab).join('\n');
const f=new Function(src+';return {r1080Sim,r1080Phi};')();
const mk=(f0,ln,ch)=>({f:f0,ln,ch:ch.map(([l,b,pp])=>({l,b,pp,ap:null}))});
const M=[mk('MONEYLINE',null,[['승',.55,.55],['무',.25,.25],['패',.2,.2]]),mk('TOTAL',2.5,[['언더',.48,.48],['오버',.52,.52]]),mk('HANDICAP',-1,[['승',.3,null],['무',.25,null],['패',.45,null]])];
const S=f.r1080Sim({sport:'축구'},M);assert(S&&S.kind==='goal');assert(Math.abs(S.hw-.55)<.03,'fits home win '+S.hw);
const h=M[2].ch;assert(h.every(c=>c.sp>0&&c.sp<1));assert(Math.abs(h.reduce((a,c)=>a+c.sp,0)-1)<.02,'3-way sums to 1');
const B=[mk('MONEYLINE',null,[['승',.6,.6],['패',.4,.4]]),mk('HANDICAP',-3.5,[['승',.5,null],['패',.5,null]])];const S2=f.r1080Sim({sport:'농구',league:'NBA'},B);assert(S2.kind==='pts'&&S2.mu>0);assert(B[1].ch[0].sp>.4&&B[1].ch[0].sp<.6);
const V=[mk('MONEYLINE',null,[['승',.7,null],['패',.3,null]]),mk('HANDICAP',-1.5,[['승',.5,null],['패',.5,null]])];const S3=f.r1080Sim({sport:'배구'},V);assert(S3.kind==='set'&&S3.q>.5);assert(V[1].ch[0].sp<.7);
console.log('r1080 ok');
