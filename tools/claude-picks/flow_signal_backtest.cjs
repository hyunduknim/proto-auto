// Read-only study (12/11, 형님 "배당흐름이 배당패턴보다 좋은건가?"): does the 📈 배당흐름 signal (our pick's price going down before kick-off)
// pick winners better than the 🎯 확률합의 chance shown in 📉 배당패턴? Uses football-data.co.uk: Pinnacle early price (PSH..) vs closing (PSCH..).
// Betman price simulated from the market average with a Betman-sized cut. Prints one REPORT line. Changes nothing on the site.
const LEAGUES = ['E0','E1','E2','E3','SP1','SP2','I1','I2','D1','D2','F1','F2','N1','P1','B1','T1','G1','SC0','SC1'];
const SEASONS = ['2122','2223','2324','2425','2526'];
const CUT = 0.86, bet = o => Math.floor((1 + (o - 1) * CUT) * 100) / 100;
function csv(t){const L=t.replace(/\r/g,'').replace(/^﻿/,'').split('\n').filter(Boolean);const h=L[0].split(',');return L.slice(1).map(r=>{const c=r.split(',');const o={};h.forEach((k,i)=>o[k]=c[i]);return o;});}
const pow=o=>{const q=o.map(x=>1/x);let lo=.5,hi=4;for(let i=0;i<60;i++){const k=(lo+hi)/2,s=q.reduce((a,x)=>a+Math.pow(x,k),0);if(s>1)lo=k;else hi=k;}const k=(lo+hi)/2,p=q.map(x=>Math.pow(x,k)),S=p.reduce((a,b)=>a+b,0);return p.map(x=>x/S);};
function game(x){const n=k=>{const v=+x[k];return v>1?v:null;};const hg=+x.FTHG,ag=+x.FTAG;if(x.FTHG===''||!Number.isFinite(hg)||!Number.isFinite(ag))return null;const C=[];
 const E=[n('PSH'),n('PSD'),n('PSA')],Z=[n('PSCH'),n('PSCD'),n('PSCA')],A=[n('AvgH')||n('BbAvH'),n('AvgD')||n('BbAvD'),n('AvgA')||n('BbAvA')];
 if(E.every(Boolean)&&Z.every(Boolean)&&A.every(Boolean)){const pe=pow(E),pa=pow(A),w=[hg>ag,hg===ag,hg<ag];['승','무','패'].forEach((l,i)=>C.push({f:'ML',l,o:bet(A[i]),p:.7*pe[i]+.3*pa[i],mv:Z[i]/E[i]-1,hit:w[i]}));}
 const EO=[n('P<2.5'),n('P>2.5')],ZO=[n('PC<2.5'),n('PC>2.5')],AO=[n('Avg<2.5')||n('BbAv<2.5'),n('Avg>2.5')||n('BbAv>2.5')];
 if(EO.every(Boolean)&&ZO.every(Boolean)&&AO.every(Boolean)){const pe=pow(EO),pa=pow(AO),w=[hg+ag<2.5,hg+ag>2.5];['언더','오버'].forEach((l,i)=>C.push({f:'OU',l,o:bet(AO[i]),p:.7*pe[i]+.3*pa[i],mv:ZO[i]/EO[i]-1,hit:w[i]}));}
 return C.length?C:null;}
const T=()=>({n:0,hit:0,odds:0});const add=(t,c)=>{t.n++;t.odds+=c.o;if(c.hit)t.hit++;};
const fin=(t,g)=>({n:t.n,perGame:+(t.n/g).toFixed(3),hit:t.n?+(t.hit/t.n*100).toFixed(1):null,avgOdds:t.n?+(t.odds/t.n).toFixed(2):null});
(async()=>{const rows=[];for(const s of SEASONS)for(const l of LEAGUES){try{const r=await fetch('https://www.football-data.co.uk/mmz4281/'+s+'/'+l+'.csv');if(r.ok)rows.push(...csv(await r.text()));}catch(_){}}
 const G=rows.map(game).filter(Boolean);
 const R={pat:T(),patDown:T(),patFlat:T(),patUp:T(),flow3:T(),flow5:T(),flowFav:T(),flowDog:T()};
 for(const C of G){const ok=C.filter(c=>c.l!=='무'&&c.o>=1.31);
  // 배당패턴 way: highest 확률합의 chance, soccer 일반승 62%+, 언오버 60%+ (the site's rule)
  const pat=ok.filter(c=>c.p>=(c.f==='ML'?.62:.60)).sort((a,b)=>b.p-a.p)[0];
  if(pat){add(R.pat,pat);add(pat.mv<=-.02?R.patDown:pat.mv>=.02?R.patUp:R.patFlat,pat);}
  // 배당흐름 way: the side whose overseas price fell the most before kick-off
  const fl=ok.slice().sort((a,b)=>a.mv-b.mv)[0];
  if(fl&&fl.mv<=-.03){add(R.flow3,fl);add(fl.p>=.5?R.flowFav:R.flowDog,fl);}if(fl&&fl.mv<=-.05)add(R.flow5,fl);}
 const g=G.length,out={games:g};for(const k in R)out[k]=fin(R[k],g);console.log('REPORT '+JSON.stringify(out));})();
