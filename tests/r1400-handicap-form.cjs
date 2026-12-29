// R1400 (형님 12/29 18:37 "마핸을 -(배당)마핸 / 플핸을 +(배당) 플핸 표시해주기"): one form everywhere — "<고른 팀> -9.5 마핸" / "+7.5 플핸"
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
// written analyses (server)
const i=s.indexOf("const R1400={on:true};const R1400_STOP"),j=s.indexOf('function r957FixAll');const S=new Function(s.slice(i,j)+';return {r1400T,r1400Pub}')();
const T=(t,h,a,l)=>S.r1400T(t,h,a,l);
for(const [t,h,a,w] of [
['버밍엄 -1 패가 2.01배로 잘 줍니다. 그래서 버밍엄 -1 패를 고릅니다.','버밍엄 시티','카디프 시티','카디프 시티 +1 플핸이 2.01배로 잘 줍니다. 그래서 카디프 시티 +1 플핸을 고릅니다.'],
['포틀랜드 -6.5는 4연패로 뺌','포틀랜드 트레일블레이저스','브루클린 네츠','포틀랜드 -6.5 마핸은 4연패로 뺌'],
['헐 +1 승 1.96','헐 시티','리즈 유나이티드','헐 +1 플핸 1.96'],
['그래서 대한항공 -1.5세트를 고릅니다.','KB손해보험 스타즈','대한항공 점보스','그래서 대한항공 -1.5 마핸을 고릅니다.'],
['휴스턴 마핸 -15.5가 낫습니다','휴스턴 로케츠','오클라호마시티 썬더','휴스턴 -15.5 마핸이 낫습니다'],
['오클라호마시티 승 1.04 · -12.5 1.74 · 224.5 오버 1.76','오클라호마시티 썬더','밀워키 벅스','오클라호마시티 승 1.04 · -12.5 마핸 1.74 · 224.5 오버 1.76'],
['핸디 홈 -9.5 1.72 · 원정 +9.5 1.84','인디애나 페이서스','LA 클리퍼스','핸디 홈 -9.5 마핸 1.72 · 원정 +9.5 플핸 1.84'],
['캐롤라이나 -1.5 (퍽라인)','캐롤라이나','탬파베이','캐롤라이나 -1.5 마핸 (퍽라인)']]){const r=T(t,h,a,[]);assert.equal(r,w);assert.equal(T(r,h,a,[]),w,'twice');}
for(const t of ['해외(드래프트킹스) 뉴저지 -205 · 기준 6.5골','유타 경기당 3.10득점 3.40실점','덴버 핸디가 -9.5에서 -11.5로 커져서','보스턴 득실 +6.5','보스턴 +6.2점','84-74 승','3승2패'])assert.equal(T(t,'뉴저지','보스턴',[]),t);
const P={'260154|번리|링컨 시티':{d:'2026-12-30',at:'x',pk:{f:'HANDICAP',ln:-1,l:'패'},how:[['핸디','⭐ 번리 -1 패 (1.60배)']],sum:'번리 -1 패',lu:{pk:{l:'패'},txt:'그대로 번리 -1 패'}}},Q=S.r1400Pub(P)['260154|번리|링컨 시티'];
assert.equal(Q.how[0][1],'⭐ 링컨 시티 +1 플핸 (1.60배)');assert.equal(Q.lu.txt,'그대로 링컨 시티 +1 플핸');assert.equal(Q.pk.l,'패');assert.equal(P['260154|번리|링컨 시티'].sum,'번리 -1 패','stored text untouched');
// page
const a=s.indexOf('function r1251Hc('),b=s.indexOf('let r1251Sp='),c=s.indexOf('function r1234Fix'),d=s.indexOf('\n',c);
const C=new Function('state','r560N',s.slice(a,b)+s.slice(c,d)+';return {r1251Hc,r1234Fix,r1400Dom,r1400P,f:t=>r1400Dom(r1234Fix(t))}')({markingGames:[{home:'멜버른 빅토리',away:'웰링턴 피닉스'},{home:'지에스칼텍스 서울 킥스',away:'흥국생명 핑크스파이더스'}]},x=>x);
assert.equal(C.r1251Hc('보스턴 셀틱스',-9.5),'보스턴 셀틱스 -9.5 마핸');assert.equal(C.r1251Hc('토론토',7.5),'토론토 +7.5 플핸');assert.equal(C.r1400P(-1,'패','번리','링컨 시티'),'링컨 시티 +1 플핸');assert.equal(C.r1400P(-1,'무'),'핸디 무 (홈 -1)');
for(const [t,w] of [['정관장 -1.5 승','정관장 -1.5 마핸'],['애틀랜타 호크스 +1.5 플러스 핸디캡 · 승','애틀랜타 호크스 +1.5 플핸'],['뉴욕 마핸 -2.5 · 1.8','뉴욕 -2.5 마핸 · 1.8'],['[핸디 -1] 멜버른 빅토리 패','[핸디] 웰링턴 피닉스 +1 플핸'],['· 지에스칼텍스 -1.5세트','· 지에스칼텍스 -1.5 마핸'],['멜버른 빅토리 -1','멜버른 빅토리 -1 마핸'],['핸디 무 (멜버른 빅토리 -1)','핸디 무 (멜버른 빅토리 -1)'],['플핸 +2.3%p','플핸 +2.3%p'],['84-74 승','84-74 승']])assert.equal(C.f(t),w);
{// ✅ 정산확인: pick and official result in the same form
const i=s.indexOf('function pastResultPickLabel('),j=s.indexOf('\n',i),line=s.slice(i,j),P=new Function('r1400P','R1400',line+';return [pastResultPickLabel,pastOfficialResultLabel]')(C.r1400P,{on:true});const m={marketFamily:'HANDICAP',line:-9.5,home:'보스턴 셀틱스',away:'클리블랜드',pick:'승',result:'패',handicapEffectiveLine:-9.5};
assert.equal(P[0](m),'보스턴 셀틱스 -9.5 마핸');assert.equal(P[1](m),'클리블랜드 +9.5 플핸');assert.equal(P[1]({...m,line:-1,result:'무'}),'핸디 무 (홈 -1)');}
console.log('r1400 ok');
