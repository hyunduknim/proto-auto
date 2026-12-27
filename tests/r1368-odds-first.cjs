// R1368 (형님 12/28 "배당먼저본다면 배당분석글 먼저"): 카드에서 배당 글이 경기력 글보다 먼저
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');const a=s.indexOf('const R1368={on:true};'),b=s.indexOf('\n',s.indexOf('function r1368Order'));
const f=new Function(s.slice(a,b)+';return r1368Order;')();
const o='<div class="r1049C r1254"><div>표<div>x</div></div></div>',x='<div class="r1207"><div class="r1207H">🧠 배당전문가 판단</div><div>y</div></div>',h='<div class="r953"><div class="r953H">🤖 리포트</div><p>경기력</p>'+o+x+'<i>끝</i></div>';
const r=f(h);assert.ok(r.indexOf('표')<r.indexOf('🤖')&&r.indexOf('🧠')<r.indexOf('🤖'));assert.equal(r.split('<div').length,r.split('</div>').length);assert.ok(r.endsWith('<div class="r953"><div class="r953H">🤖 리포트</div><p>경기력</p><i>끝</i></div>'));assert.equal(f('<div>없음</div>'),'<div>없음</div>');console.log('r1368 ok');
