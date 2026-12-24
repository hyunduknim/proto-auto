// R1306 (형님 12/25 03:15 "팩트체크하고"): 하루 한 경기, 같은 경기가 두 번 들어가지 않음
const fs=require('fs'),assert=require('assert/strict');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const a=s.indexOf('const R871={'),b=s.indexOf('function r482TeamData(',a);const kst=ms=>new Date(ms+9*3600e3).toISOString().slice(0,10);
const f=new Function('perfTeamKey','kstDateFromMs','norm',s.slice(a,b)+';return r871Season;')(()=>'x',kst,x=>String(x).replace(/ /g,''));const k=Date.parse('2026-12-25T16:30:00+09:00');
const t={name:'서울삼성 썬더스',scoreUnit:'POINTS',matches:[{date:'2026-12-20',home:true,opponent:'KT소닉붐',gf:82,ga:76,providerGameId:'1'},{date:'2026-12-18',home:true,opponent:'소노',gf:71,ga:79,providerGameId:'2'}]};
const st={r871Log:{a:{lg:'KBL',h:'서울삼성 썬더스',a:'수원KT 소닉붐',d:'2026-12-20',hs:69,as:72},b:{lg:'KBL',h:'서울삼성 썬더스',a:'울산현대모비스 피버스',d:'2026-12-22',hs:99,as:96}}};
const r=f({league:'KBL',sport:'농구'},t,st,k);assert.deepEqual(r.matches.map(x=>x.date+' '+x.gf+'-'+x.ga),['2026-12-22 99-96','2026-12-20 82-76','2026-12-18 71-79']);assert.equal(r.wins,2);
const o=f({league:'KOVO남',sport:'배구'},{name:'OK저축은행 읏맨',scoreUnit:'SETS',matches:[]},{},k);assert.equal(o.matches[0].date,'2026-12-20');assert.equal(o.matches[0].gf,0);
console.log('r1306 ok');
