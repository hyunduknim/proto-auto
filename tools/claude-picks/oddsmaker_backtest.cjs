// Read-only study (12/11, 형님 "자동마킹에 오즈메이커 분석 만들어 줄수 있나?"): does the side a home-market bookmaker prices tighter
// (짜게) than Pinnacle win more often? Market average (AvgH..) stands in for Betman-like books; football-data.co.uk 2021-26. REPORT line only.
const LEAGUES=['E0','E1','E2','E3','SP1','SP2','I1','I2','D1','D2','F1','F2','N1','P1','B1','T1','G1','SC0','SC1'],SEASONS=['2122','2223','2324','2425','2526'];
const CUT=.86,bet=o=>Math.floor((1+(o-1)*CUT)*100)/100;
function csv(t){const L=t.replace(/\r/g,'').replace(/^﻿/,'').split('\n').filter(Boolean);const h=L[0].split(',');return L.slice(1).map(r=>{const c=r.split(',');const o={};h.forEach((k,i)=>o[k]=c[i]);return o;});}
const pow=o=>{const q=o.map(x=>1/x);let lo=.5,hi=4;for(let i=0;i<60;i++){const k=(lo+hi)/2,s=q.reduce((a,x)=>a+Math.pow(x,k),0);if(s>1)lo=k;else hi=k;}const k=(lo+hi)/2,p=q.map(x=>Math.pow(x,k)),S=p.reduce((a,b)=>a+b,0);return p.map(x=>x/S);};
function grp(P,A,labs,win,f){const pe=pow(P),pa=pow(A),r=A.map((a,i)=>a/P[i]),m=r.reduce((x,y)=>x+y,0)/r.length;return labs.map((l,i)=>({f,l,o:bet(A[i]),p:.7*pe[i]+.3*pa[i],rel:r[i]/m,hit:win[i]}));}
function game(x){const n=k=>{const v=+x[k];return v>1?v:null;};if(x.FTHG==='')return null;const hg=+x.FTHG,ag=+x.FTAG;if(!Number.isFinite(hg)||!Number.isFinite(ag))return null;let C=[];
 const P=[n('PSH'),n('PSD'),n('PSA')],A=[n('AvgH')||n('BbAvH'),n('AvgD')||n('BbAvD'),n('AvgA')||n('BbAvA')];if(P.every(Boolean)&&A.every(Boolean))C=C.concat(grp(P,A,['승','무','패'],[hg>ag,hg===ag,hg<ag],'ML'));
 const PO=[n('P<2.5'),n('P>2.5')],AO=[n('Avg<2.5')||n('BbAv<2.5'),n('Avg>2.5')||n('BbAv>2.5')];if(PO.every(Boolean)&&AO.every(Boolean))C=C.concat(grp(PO,AO,['언더','오버'],[hg+ag<2.5,hg+ag>2.5],'OU'));return C.length?C:null;}
const T=()=>({n:0,hit:0,odds:0}),add=(t,c)=>{t.n++;t.odds+=c.o;if(c.hit)t.hit++;},fin=(t,g)=>({n:t.n,perGame:+(t.n/g).toFixed(3),hit:t.n?+(t.hit/t.n*100).toFixed(1):null,avgOdds:t.n?+(t.odds/t.n).toFixed(2):null});
(async()=>{const rows=[];for(const s of SEASONS)for(const l of LEAGUES){try{const r=await fetch('https://www.football-data.co.uk/mmz4281/'+s+'/'+l+'.csv');if(r.ok)rows.push(...csv(await r.text()));}catch(_){}}
 const G=rows.map(game).filter(Boolean),R={pat:T(),patTight:T(),patMid:T(),patLoose:T(),tight3:T(),tight3Fav:T(),tight3Dog:T(),loose3:T(),tightOnlyOdds:T()};
 for(const C of G){const ok=C.filter(c=>c.l!=='무'&&c.o>=1.31);
  const pat=ok.filter(c=>c.p>=(c.f==='ML'?.62:.60)).sort((a,b)=>b.p-a.p)[0];if(pat){add(R.pat,pat);add(pat.rel<=.98?R.patTight:pat.rel>=1.02?R.patLoose:R.patMid,pat);}
  const t=ok.slice().sort((a,b)=>a.rel-b.rel)[0];if(t&&t.rel<=.97){add(R.tight3,t);add(t.p>=.5?R.tight3Fav:R.tight3Dog,t);if(t.o<=2.2)add(R.tightOnlyOdds,t);}
  const lo=ok.slice().sort((a,b)=>b.rel-a.rel)[0];if(lo&&lo.rel>=1.03)add(R.loose3,lo);}
 const g=G.length,out={games:g};for(const k in R)out[k]=fin(R[k],g);console.log('REPORT '+JSON.stringify(out));})();
