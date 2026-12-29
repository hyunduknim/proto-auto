// R1430: league and team logos. The block in 자동마킹.js is the built one, names find the right logo, and a name two teams share gets one only when the league is known
const fs=require('fs'),path=require('path'),assert=require('assert'),vm=require('vm'),R=path.join(__dirname,'..');
require('child_process').execFileSync(process.execPath,[path.join(R,'tools/logos/build.cjs'),'--check']);
const s=fs.readFileSync(path.join(R,'자동마킹.js'),'utf8'),a=s.indexOf('/* <r1430 client>'),b=s.indexOf('/* </r1430 client> */');assert(a>0&&b>a);
const c={r560N:x=>String(x),r1389K:'soc',r983Esc:x=>x};vm.createContext(c);vm.runInContext(s.slice(a,b)+';this.T=r1430T;this.G=r1430Lg;this.Cr=r1430Cr;this.R=R1430;this.Bad=r1430Bad;',c);
const card=(t)=>({textContent:t,parentElement:null});
assert(/nba\/500\/bos\.png/.test(c.T('보스턴 셀틱스')));assert(/soccer\/500\/361\.png/.test(c.T('뉴캐슬 유나이티드')));assert(/soccer\/500\/5323\.png/.test(c.T('뉴캐슬 제츠')));
assert.equal(c.T('없는 팀'),'');
// a bare sponsor name: only with its league on the card
assert.equal(c.T('삼성'),'');const k=c.T('삼성',card('KBL 삼성'));assert(k);assert.equal(c.T('삼성',card('KBO 삼성')),'');
const m=c.T('정관장',card('🏀 KBL · 정관장')),w=c.T('정관장',card('🏐 V리그 여자 · 정관장'));assert(m&&w&&m!==w);
const w1=c.T('KB스타즈',card('WKBL'));assert(/highlightly/.test(w1));assert(c.T('KB Stars',card('V리그 남자'))!==w1);
assert.equal(c.T('정관장'),'');
for(const l of ['EPL','라리가','분데스리','세리에A','프리그1','EFL챔','UCL','NBA','NHL','KBL','KOVO남','KOVO여','A리그'])assert(c.G(l),l);
assert.equal(c.G('WKBL'),''); // no real WKBL logo found; the KBL one would be wrong
c.R.on=true;
// shield stays for a team without a logo, and when a picture failed; the switch turns everything off
assert.equal(c.Cr('없는 팀','<i>s</i>'),'<i>s</i>');assert(/class="r1430 q"/.test(c.Cr('리버풀','<i>s</i>')));c.Bad.add(c.T('리버풀'));assert.equal(c.Cr('리버풀','<i>s</i>'),'<i>s</i>');c.R.on=false;assert.equal(c.Cr('첼시','x'),'x');
console.log('ok r1430');
