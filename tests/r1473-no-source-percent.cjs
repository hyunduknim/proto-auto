// R1473 (owner 12/31 23:57): 업체별 몇 % 표시는 화면에서 뺌
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8'),i=s.slice(s.indexOf('const INDEX=`'));
assert(!i.includes("'% · 벳페어 '"));assert(!i.includes("'피나클 70% + 벳페어 30%'"));assert(!i.includes('벳페어 일반승 확률 홈'));
for(const f of ['function r902Line(st,m,st2,np){','function r507ProbHtml(m){'])assert(i.includes(f+"if(typeof R1473!=='undefined'&&R1473.on)return '';"));assert(i.includes('🎯 적중 확률'));console.log('ok r1473');
