// R1441 (형님 12/30 03:31 "글이 너무길어 / 코너 경고는 팀비교에다가 넣고 / 결장 변수 날씨 이것만 따로 만들어줘")
const fs=require('fs'),path=require('path'),assert=require('assert/strict');const s=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
const cut=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>0&&j>i,a);return s.slice(i,j);};
const page=cut('const R1440C={on:true}','function r1420Perf(');assert(!/`|\$\{|\\/.test(page),'page code sits in a template');
const help=cut('function r1420Rows(v)','function r1420Avg(');
const F=new Function('r983Esc','r1420Nm','r1420Out','r1357T','state','window',help+page+';return {box:r1441Box,rows:r1441Rows,why:r1441Why,R:R1441};')(x=>String(x),m=>[m.home,m.away],()=>'',t=>String(t||''),{},{});
const H={n:10,c:[6,3.5],c10:4,y:[1.2,2],r:[0,0],f:9,gn:10,fg:[6,0,0],fc:[0,1,3],lt:[3,1],g14:3,nx:[3,'uefa.champions','X']},A={n:8,c:[4,5.5],c10:3,y:[3,2],r:[2,0],f:12,gn:8,fg:[2,1,0],fc:[1,1,3],lt:[1,5],g14:2};
const m={sport:'축구',home:'가',away:'나',r1440:{l:'eng.1',H,A,L:[100,10,3.4],w:[3,4.2,90,0,4,18]}},v={rows:[['🚑 결장·선발','홍길동 결장'],['🚨 변수','짧은 변수']],pf:{risk:'하나입니다. 둘입니다. 셋입니다.'}},same={same:true,chg:null};
let h=F.box(m,v,same);assert.equal((h.match(/<li>/g)||[]).length,3,'three lines only');for(const t of ['결장','홍길동 결장','변수','하나입니다. 둘입니다.','주전을 아낄','날씨','비 4.2mm · 3도 · 공이 미끄럽습니다'])assert(h.includes(t),t+h);assert(!/셋입니다|r14T|코너킥|먼저 넣은/.test(h));
h=F.box(m,v,{same:false,oth:true});assert(!/하나입니다/.test(h)&&/선제골|먼저/.test(h),'a risk written for another pick is not shown');
h=F.box({sport:'축구',home:'가',away:'나'},null,same);assert(/아직 들어온 소식이 없습니다/.test(h)&&!/날씨|변수<\/b>/.test(h));assert.equal(F.box({_nhl:true,home:'가',away:'나'},null,same),'');
h=F.box({...m,r643:{done:true,home:{miss:5,names:['a','b','c','d']},away:{miss:0,names:[]}}},v,same);assert(/선발 명단 나옴 · 가 주전 5명 빠짐 \(a, b, c 외\) · 나 주전 그대로/.test(h)&&!/홍길동/.test(h),h);
let r=F.rows(m);assert.deepEqual(r.map(x=>x[0]),['코너킥','내준 코너킥','경고','퇴장']);assert.deepEqual(r[2].slice(1),['1.2장','3.0장','h']);assert(/8~10경기 평균/.test(r.sub));assert.equal(F.rows({sport:'축구',home:'가',away:'나'}).length,0);assert.equal(F.rows({sport:'농구'}).length,0);
let w=F.why([['홈','한 문장짜리 긴 까닭입니다. 덧붙입니다.'],['결장','누가 빠집니다.'],['가격','꽤 긴 첫 문장이 여기 있습니다. 다만 뒤집는 말이 있습니다.'],['수비','세 번째로 적은 까닭입니다.'],['그림','2-1을 봅니다.']],{ex:[2,1]},'누가 결장');
assert.deepEqual(w,[['홈','한 문장짜리 긴 까닭입니다.'],['가격','꽤 긴 첫 문장이 여기 있습니다. 다만 뒤집는 말이 있습니다.'],['수비','세 번째로 적은 까닭입니다.']]);
assert(s.includes("R.sub='")&&(s.match(/r1303Html\(m,1\)/g)||[]).length===2);console.log('r1441 ok');
