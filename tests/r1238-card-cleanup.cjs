// R1238 (형님 12/21 16:50 "경기력배당분석에 오류는없는지 그것도 검토해주고 필요없는건 삭제해줘"): 경기분석 card clean-up
const fs=require('fs'),path=require('path'),assert=require('assert');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
const G="(typeof R1238!=='undefined'&&R1238.on)";
assert(src.includes('const R1238={on:true};'),'switch');
// removed parts stay behind the switch (data kept)
assert(src.includes("if(R1117.on&&!"+G+")h+=R1228.on?r1228Fold('⭐ 경기력 분석 픽'"),'⭐ fold hidden');
assert(src.includes("if("+G+"){}else if(P.p3&&P.p3.length===3){"),'홈승/무/원정승 row hidden');
assert(src.includes("'><summary>자세히</summary>'+("+G+"?'':bf)+(R1117.on&&ex&&!"+G+"?"),'old opinions + 벳페어 duplicate hidden');
// numbering runs with no gap
{const i=src.indexOf("if("+G+"){const cn='①②③④⑤⑥⑦⑧'");assert(i>0);const j=src.indexOf('s2=W.join(NL);}',i);const code=src.slice(i,j);
const W=['① a','② b','③ c','⑤ d','⑥ e','plain'];new Function('W','R1238',code)(W,{on:true});assert.deepStrictEqual(W,['① a','② b','③ c','④ d','⑤ e','plain']);}
// 본전 근처 only within 3%p
assert(src.includes("hr<be-.03?'. 본전('+pc(be)+')보다 '+Math.round((be-hr)*100)+'%p 낮은 구간입니다.'"),'본전 text');
// 🔥 names the overseas average for Highlightly-based chances
assert(src.includes('odds:o,hl:ov.hl?1:0,pin:'),'steam keeps source');
assert(src.includes("const W9=("+G+"&&x.hl)?'해외 평균':'피나클'"),'badge wording');
console.log('r1238 ok');
