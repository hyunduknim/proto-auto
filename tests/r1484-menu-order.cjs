// R1484 (형님 1/1 04:49 "메뉴를 가나다 순으로 해줘")
const fs=require('fs'),assert=require('assert');const c=fs.readFileSync(__dirname+'/../tools/design/lux.css','utf8'),s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const L=[...c.matchAll(/button#(tab\w+)\{order:(\d+)\}/g)].map(m=>[m[1],+m[2]]).sort((a,b)=>a[1]-b[1]).map(x=>new RegExp('id="'+x[0]+'"[^>]*>(?:<!--.*?-->)?<i>[^<]*</i><span>([^<]+)').exec(s)[1]);
assert.equal(L.length,16);assert.deepEqual(L.slice(0,2),['자동마킹','정산확인']);const k=L.slice(2).filter(x=>/^[가-힣]/.test(x));assert.deepEqual(k,[...k].sort((a,b)=>a.localeCompare(b,'ko')));assert.equal(L[15],'NHL');console.log('ok r1484',L.join(' '));
