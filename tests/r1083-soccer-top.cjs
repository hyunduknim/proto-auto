// R1083: soccer 일반승 never 가장추천 (not started games)
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const i=s.indexOf('function r1083Fix(state){'),j=s.indexOf('\nfunction ',i+5);const f=new Function('started',s.slice(i,j)+';return r1083Fix;')(x=>!!x.st);
const st={markets:[{displayGrade:'가장추천',sport:'축구',marketFamily:'MONEYLINE',gmTs:'260145'},{displayGrade:'가장추천',sport:'농구',marketFamily:'MONEYLINE',gmTs:'260145'},{displayGrade:'가장추천',sport:'축구',marketFamily:'MONEYLINE',gmTs:'260145',st:1},{displayGrade:'가장추천',sport:'축구',marketFamily:'HANDICAP',gmTs:'260145'}]};
assert.strictEqual(f(st),1);assert.deepStrictEqual(st.markets.map(x=>x.displayGrade),['추천','가장추천','가장추천','가장추천']);console.log('r1083 ok');
