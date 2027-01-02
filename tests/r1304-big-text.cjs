// R1304 (owner 12/24 21:22): 누적 성적 큰 상자
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const a=s.indexOf('function r1304Box('),B=s.slice(a,s.indexOf('\n',a));assert.ok(a>0&&!B.includes('`')&&!B.includes('\\')&&!B.includes('${'));
const f=new Function('R1508',B+';return r1304Box;')({on:false}),f8=new Function('R1508',B+';return r1304Box;')({on:true});/* R1508: no 수익률 */assert.ok(!f8('t',{n:3,hit:2,miss:1,void:2,roi:3.2}).includes('수익률')&&f8('t',{n:3,hit:2,miss:1,void:2,roi:3.2}).includes('<div class="r854S">적특 2</div>')&&!f8('t',{n:3,hit:2,miss:1,void:0,roi:3.2}).includes('r854S'));
const x=f('📊 해외축구 누적 성적',{n:96,hit:66,miss:30,void:2,roi:3.2});for(const t of ['class="r854Box"','<b>66</b>적중','<i>30</i>낙첨','<span>69%</span>','수익률 +3.2% · 적특 2'])assert.ok(x.includes(t),t);
const y=f('📊 국내경기 누적 성적',{n:36,hit:17,miss:19,void:0,roi:-23.3});assert.ok(y.includes('<span>47%</span>')&&y.includes('수익률 -23.3%')&&!y.includes('적특'));
assert.ok(!f('t',{n:0,hit:0,miss:0,void:1}).includes('NaN'));
assert.equal(s.split("r1304Box('📊").length-1,2);assert.ok(s.includes('#r617Panel .r662W,#r738Panel .r662W{font-size:'));
console.log('r1304 ok');
