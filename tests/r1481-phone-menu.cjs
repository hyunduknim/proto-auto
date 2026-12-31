// R1481 (형님 1/1 04:27 "해바"): 휴대폰 메뉴 4칸 4줄, 카드 그림은 선 그림, 결과 색 그림은 그대로
const fs=require('fs'),assert=require('assert'),D=__dirname+'/../tools/design/',c=fs.readFileSync(D+'lux.css','utf8'),r=fs.readFileSync(D+'emoji.range','utf8').split(',');
assert(c.includes('grid-template-columns:repeat(4,minmax(0,1fr))'));for(const e of '⭕❌✅🔴⚠')assert(!r.includes('U+'+e.codePointAt(0).toString(16).toUpperCase()),e);assert(r.includes('U+1F3AF'));
assert(fs.readFileSync(__dirname+'/../자동마킹.js','utf8').includes('font-family:ProtoLine'));assert(fs.readFileSync(__dirname+'/../자동마킹.js','utf8').includes(fs.readFileSync(D+'emoji.woff2').toString('base64')),'font text whole');console.log('ok r1481');
