// R1272: 하키 카드에도 💹 배당 리포트 · 시장마다 줄바꿈
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const a=s.indexOf('const R1272={on:true};'),b=s.slice(a,s.indexOf('function r1068Card(m)',a));assert.ok(a>0&&!b.includes('`')&&!b.includes('\\'));
const f=new Function('r1235Sum','r983Esc','r1274Nhl',b+';return {r1272Br,r1272Nhl}')((t)=>String(t||'').split('배당 전문가 시각: ')[1]||'',x=>x,()=>'');
assert.equal(f.r1272Br('일반승은 A. 핸디는 B. 골 수는 C. 가장 나은 선택은 D.').split('<br>').length,4);
assert.ok(f.r1272Nhl({_nhl:{sum:'①\n배당 전문가 시각: 값'}}).includes('💹 배당 리포트'));assert.equal(f.r1272Nhl({_nhl:{sum:'①'}}),'');assert.equal(f.r1272Nhl({}),'');console.log('r1272 ok');
