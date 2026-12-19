// R1222 (owner 12/19 22:21 "경기분석에 선발명단후 변경 거기에다가 추가해줘"): the 🔄 선발 확인 후 바뀐 경기 list also shows at the top of 🔎 경기분석
const fs=require('fs'),path=require('path'),assert=require('assert');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
function grab(name){const i=src.indexOf('function '+name+'(');assert(i>=0,name);let d=0,j=src.indexOf('{',i);for(let k=j;k<src.length;k++){if(src[k]==='{')d++;else if(src[k]==='}'){d--;if(!d)return src.slice(i,k+1);}}}
const code=grab('r1222Lu');assert(!/`|\$\{|\\/.test(code));
assert(src.includes("if(R1117.on)h+=r1117Rec(st);/* R1222")&&src.includes('h+=r1222Lu();'),'placed under the record in 경기분석');
const f=new Function('L',"function r1187List(){return L;}"+code+';return r1222Lu;');
const one=f('<div class="r617Hd"><b>🔄 선발 확인 후 바뀐 경기</b><small>x</small></div><div class="r1187 c"><b>23:00 A vs B</b> · 22:00 확인<p>주전 빠짐</p></div>')();
assert(one.includes('<details class="r985D r1222" open')&&one.includes('1경기 바뀜')&&one.includes('주전 빠짐')&&!one.includes('r617Hd'));
const none=f('<div class="r617Hd"><b>t</b><small>x</small></div><div class="r1187 w">오늘은 아직 바뀐 경기가 없습니다</div>')();
assert(none.includes('아직 없음')&&!none.includes(' open'));
assert.strictEqual(f('')(),'');
console.log('r1222 ok');
