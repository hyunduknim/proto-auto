// R1308 (형님 12/25 04:36 "추천픽은 가스공사승 클로드는 LG플핸인데 이런 이상한 픽말고 제대로 만들어줘")
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const i=s.indexOf('const R1308={on:true};'),j=s.indexOf('if(m._nhl){const X=r1219Mk',i),b=s.slice(i,j);assert.ok(i>0&&!b.includes('`')&&!b.includes('\\'));
const gas={f:'MONEYLINE',l:'패',ln:null,lab:'가스공사 승',o:1.37,p:.68},lg={f:'HANDICAP',l:'승',ln:4.5,lab:'LG +4.5',o:1.82,p:.49};
const mk=(star,ex)=>new Function('R1278','r1228Star','r1228Ex','r1279P','r1228Final','r1228Same','r1275Side','r1452Near','R1452',b+'return F;}catch(_){return F;}}return {r1278Fill,r1308Dif,r1308Txt};')({on:true},()=>star,()=>ex,(m,z)=>z.p,()=>({...gas,k:'a'}),(a,b)=>a.f===b.f&&a.l===b.l&&(a.ln??null)===(b.ln??null),(f,l)=>f==='TOTAL'?'T'+l:'M'+l,(m,a,b)=>a.f===b.f&&a.l===b.l&&(a.ln??null)===(b.ln??null),{on:false});
const m={ana:1};let F=mk(lg,gas);assert.equal(F.r1278Fill(m,{...gas,k:'a'}).lab,'LG +4.5','the written pick is the 최종 픽, not the cheap favourite');
assert.equal(F.r1308Dif(m,lg),null);assert.equal(F.r1308Dif(m,gas).lab,'LG +4.5');assert.equal(mk(null,gas).r1278Fill(m,{...gas,k:'a'}).lab,'가스공사 승');
assert.ok(F.r1308Txt(gas,[gas,lg]).includes('갈린')&&F.r1308Txt(gas,[gas,gas]).includes('같은 픽')&&F.r1308Txt(gas,[gas,{f:'HANDICAP',l:'패',ln:4.5}]).includes('같은 팀'));
assert.ok(s.includes("x.F&&x.F.weak),X9="));assert.ok(s.includes('||r1310Gone(m)):null,q8='),'R1310: 기준 점수가 바뀌면 예전 픽 글도 안 보임');console.log('r1308 ok');
