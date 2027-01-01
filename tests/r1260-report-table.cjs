// R1260 (owner 12/22 08:02): 경기력 리포트 = 예전 차트 모양을 글로 · 우세는 빨간색
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const i=s.indexOf('/* R1256 (owner'),j=s.indexOf('/* R1242 (owner',i),b=s.slice(i,j);assert.ok(i>0&&b.includes('const R1260={on:true}')&&!b.includes('\\')&&!b.includes('`')&&!b.includes('$'+'{'));
assert.ok(s.includes('b.r1256{color:#ff5c5c!important')&&!s.includes('초록 글씨 = 앞서는'));
const f=new Function('r560N','r983Esc','r1187Perf',b+';return {r1256Html,r1260Html};')(x=>x,x=>x,()=>null);const m={home:'클리블랜드 캐벌리어스',away:'뉴욕 닉스'};
const R=[['📊 시즌 순위','클리블랜드 동부 11위 12승 17패 · 뉴욕 동부 6위 15승 13패'],['🏟 홈·원정','클리블랜드 홈 8승8패 · 뉴욕 원정 8승7패'],['🚑 결장','뉴욕 브런슨 결장'],['🗓 일정·체력','클리블랜드 백투백 둘째 날(전날 유타전) · 뉴욕 이틀 쉼'],['⚔️ 매치업','미첼 vs 타운스'],['🚨 변수','뉴욕 원정 3연전 마지막'],['🔢 예상 점수','클리블랜드 113 : 108 뉴욕 · 합계 약 221점']];
const h='<div class="r953">'+R.map(r=>'<div class="r953R"><em>'+r[0]+'</em><p>'+r[1]+'</p></div>').join('')+'<div class="r1049C">결론</div></div>';
const cx={score:[42,58],metrics:[{name:'시즌 성적',ht:'11승17패',at:'15승13패'},{name:'최근 5경기',ht:'2승3패',at:'3승2패'},{name:'평균 실점',ht:'116.3',at:'107.4',low:true},{name:'공격 효율 (100포제션 득점)',ht:'110.7',at:'110.8'}]};
const o=f.r1260Html(f.r1256Html(h,m),m,cx),t=o.split('<div class="r1260S">')[0];
for(const x of ['<span class="">동부 11위 12승 17패</span><em>시즌 순위</em><span class="w">동부 6위 15승 13패</span>','<em>경기력 점수</em><span class="w">58점</span>','<em>평균 실점</em><span class="w">107.4</span>','<span class="">연속 경기</span><em>쉰 날</em><span class="w">이틀 쉼</span>','<span class="w">113</span><em>예상 점수</em>','<span class="">110.7</span><em>공격 효율</em><span class="">110.8</span>'])assert.ok(t.includes(x),x);
assert.ok(!t.includes('시즌 성적'));assert.ok(o.includes('자세한 글 보기')&&o.indexOf('브런슨')<o.indexOf('자세한 글 보기')&&o.indexOf('타운스')>o.indexOf('자세한 글 보기')&&o.indexOf('원정 3연전')<o.indexOf('자세한 글 보기'));assert.ok(o.endsWith('<div class="r1049C">결론</div></div>'));assert.equal(f.r1260Html(o,m,cx),o);console.log('r1260 ok');
