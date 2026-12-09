// R1099: soccer 일반승 72%+, price floor −8% vs fair, volleyball 추천 needs overseas 65%+
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(s.includes('const R1099={on:true,mlMin:.72,price:-.08,vbMin:.65};'));
assert.ok(s.includes("Math.max(R1082.away,R1099.mlMin)")&&s.includes("Math.max(R1082.home,R1099.mlMin)"));
assert.ok(s.includes("R1099.on&&x.sport==='배구'&&(best.pin==null||Number(best.p)<R1099.vbMin)"));
const R1099={on:true,price:-.08},R1057={on:true,hcPen:.06};const k=new Function('R1099','R1057',s.slice(s.indexOf('function r1084K(c){'),s.indexOf('(bad?1:0);}')+11)+';return r1084K;')(R1099,R1057);
const a={x:{sport:'축구',marketFamily:'TOTAL'},p:.66,pin:.66,odds:1.30*1},b={x:{sport:'축구',marketFamily:'HANDICAP'},p:.62,pin:.62,odds:1.55};
a.odds=1.33;assert.ok(k(b)>k(a),'1.33×66% = −12% → loses to 1.55×62%');a.odds=1.45;assert.ok(k(a)>k(b));
console.log('r1099 ok');
