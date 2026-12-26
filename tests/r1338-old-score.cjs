// R1338 (형님 12/26 15:56 "디비 대 정관장경기 이상한듯"): minute counts up, "방금" only for a fresh score, a long stretch without a score says so, no invented slope
const fs=require('fs'),A=require('assert'),path=require('path');const s=fs.readFileSync(path.join(__dirname,'../자동마킹.js'),'utf8');
const i=s.indexOf('function r1338C(g)'),j=s.indexOf('function r1319Kbl(',i),c=s.slice(i,j);A(i>0&&j>i&&!/[`\\]/.test(c)&&!c.includes('$'+'{'));
const M=new Function("const r804Kt=t=>'T'+Math.round((Date.now()-t)/1000);"+c+/function r1338Y[^\n]+/.exec(s)[0]+';return {C:r1338C,W:r1338W,S:r1338S,Y:r1338Y};')();const n=Date.now(),z=a=>[4,1,1,(n-a*1000)/1000];
A.strictEqual(M.C({src:'as',sp:'농구',clock:'8분'}),'8분째');A.strictEqual(M.C({src:'espn',sp:'농구',clock:'8:01'}),'8:01');A.strictEqual(M.C({src:'as',sp:'농구'}),'');
A.strictEqual(M.W(z(20)),'방금 ');A.strictEqual(M.W(z(400)),'T400 ');
const g=(a,o)=>({live:true,stx:'4쿼터',up:n-a*1000,...o});A.strictEqual(M.S(g(10),z(60)),'');A(M.S(g(10),z(400)).includes('T400 뒤로 점수 변화 없음 · T10에 다시 확인'));A(M.S(g(500),z(600)).includes('T500 뒤로 새 점수 자료가 안 들어오고'));
for(const o of [{live:false},{stx:'하프타임'},{stx:'쿼터 휴식'},{up:0}])A.strictEqual(M.S(g(10,o),z(400)),'');A(M.S(g(10,{stx:'3세트'}),z(400)));
A(M.Y([200,230],true,430)>=270);A(M.Y([400],true,430)<400);A(M.Y([200],false,430)<200);
A(!/'방금 '\+\[0,1\]/.test(s));A(s.includes("'득점 기록'"));A.strictEqual('🏀 4쿼터 8분 · DB'.replace(/(쿼터|연장) ([0-9]+분) /,'$1 $2째 '),'🏀 4쿼터 8분째 · DB');console.log('r1338 ok');
