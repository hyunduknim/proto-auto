// R1074: Highlightly bookmaker average stands in for Pinnacle on Korean basketball/volleyball
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const grab=(re)=>{const m=s.match(re);assert(m,String(re));return m[0];};
const src=[grab(/const R1020=\{[\s\S]*?\}\};/),grab(/function r1020Re\(kr\)\{[\s\S]*?return best\?new RegExp\(best\[1\],'i'\):null;\}/),grab(/const R1074=\{[^;]*\};/),grab(/function r1074Find\(state,m\)\{[\s\S]*?\nfunction r1074At/).replace(/\nfunction r1074At$/,''),grab(/function r1074At\(D,line,minN\)\{[\s\S]*?\nfunction r1074Ov/).replace(/\nfunction r1074Ov$/,''),grab(/function r1074Ov\(state,m\)\{[\s\S]*?\nfunction r507Attach/).replace(/\nfunction r507Attach$/,'')].join('\n');
const f=new Function('gameTimeMs',src+';return {r1074Ov,r1074Find,r1020Re};');
const T=Date.parse('2026-12-05T10:00:00Z');const g=m=>T;const {r1074Ov,r1074Find}=f(g);
const st={r1074:{odds:[
 {sp:'bb',lg:'KBL',t:T,h:'KoGas Seoul Thunder',a:'Seoul Thunders',ml:[.35,20],tot:{'160.5':[.55,10],'162.5':[.45,12]},spr:{'5.5':[.52,8]},at:T-3600e3,n:20},
 {sp:'bb',lg:'WKBL Women',t:T,h:'S-Birds Women',a:'Samsung Blue Minx Women',ml:[.4,12],tot:{},spr:{},at:T-3600e3,n:12},
 {sp:'vb',lg:'Volleyball League Women',t:T,h:'Expressway Co Women',a:'GS Caltex Women',ml:[.55,30],tot:{'180.5':[.5,10]},spr:{'1.5':[.5,5]},at:T-3600e3,n:30}]}};
let o=r1074Ov(st,{league:'KBL',home:'대구한국가스공사',away:'서울삼성',marketFamily:'MONEYLINE'});assert(o&&Math.abs(o.probs['승']-.35)<1e-9&&o.w===.6&&/HL평균20곳/.test(o.src),'kbl ml');
o=r1074Ov(st,{league:'KBL',home:'대구한국가스공사',away:'서울삼성',marketFamily:'TOTAL',line:161.5});assert(o&&Math.abs(o.probs['오버']-.5)<1e-9,'interp total');
o=r1074Ov(st,{league:'KBL',home:'대구한국가스공사',away:'서울삼성',marketFamily:'HANDICAP',line:5.5});assert(o&&o.probs['승']===.52,'spread');
o=r1074Ov(st,{league:'WKBL',home:'신한은행',away:'삼성생명',marketFamily:'MONEYLINE'});assert(o&&o.probs['승']===.4,'wkbl');
assert(r1074Ov(st,{league:'KBL',home:'신한은행',away:'삼성생명',marketFamily:'MONEYLINE'})===null,'women not for KBL');
o=r1074Ov(st,{league:'KOVO여',home:'한국도로공사',away:'GS칼텍스',marketFamily:'HANDICAP',line:1.5});assert(o===null,'no vb set handicap');
o=r1074Ov(st,{league:'KOVO여',home:'한국도로공사',away:'GS칼텍스',marketFamily:'TOTAL',line:180.5});assert(o&&o.probs['언더']===.5,'vb total');
assert(r1074Ov(st,{league:'NBA',home:'a',away:'b',marketFamily:'MONEYLINE'})===null,'only korean');
assert(s.includes("await settlementCheck('HL_ODDS',()=>r1074Refresh(cur));"));assert(s.includes("h=r1074Ov(state,m);}catch(_){}if(h)m.r507Overseas=h;"));
console.log('r1074 ok');
