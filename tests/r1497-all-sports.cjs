// R1497: 📋 팀 성적표 for every sport — hockey from the NHL's file, its lines, overtime, the spring games, draws in KBO, double names. node tests/r1497-all-sports.cjs
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8'),L=require('../tools/h2h/nhl_lines.cjs').line;
const c=vm.createContext({URL,URLSearchParams,Request,Response,Headers,TextEncoder,TextDecoder,AbortController,AbortSignal,console,setTimeout,clearTimeout,structuredClone,crypto:globalThis.crypto});
vm.runInContext(src.replace('export class ProtoStateDO','class ProtoStateDO').replace('export class R958Cache','class R958Cache').replace('export default {','const W={'),c);const run=x=>vm.runInContext(x,c),J=x=>JSON.parse(run('JSON.stringify('+x+')'));
const m=s=>Date.parse(s)/6e4,now=Date.parse('2027-01-02T00:00:00Z');c.now=now;
// 보스턴 3:2 (home -1.5), then 2:2 with an overtime loss, one game of last season, one still to come
c.N={T:['보스턴','토론토'],G:[[m('2026-04-01T23:00Z'),0,1,9,0],[m('2026-12-28T00:00Z'),0,1,3,2],[m('2026-12-30T00:00Z'),1,0,2,2,1],[m('2027-01-02T10:00Z'),0,1]],O:{[m('2026-12-28T00:00Z')+'|보스턴']:[-1.5,5.5],[m('2026-12-30T00:00Z')+'|토론토']:[1.5,4]}};
const T=J('[...r1497T(N,now)]');assert.equal(T.length,2);const b=T.find(x=>x[0]==='하키|보스턴')[1];
assert.deepEqual(b.g,[['2026-12-30',0,'토론토',2,2,0,-1.5,-1,4,1,-1],['2026-12-28',1,'토론토',3,2,1,-1.5,-1,5.5,0,0]]);
assert.equal(T.find(x=>x[0]==='하키|토론토')[1].g[0][10],1);
// KBO draw (승패 paid back), spring games only for the season shown, a club under two names, KOVO cup left out
c.R=[['2026-05-01','18:30','야구','KBO','LG 트윈스','KT 위즈',null,null,null,[1.5,0],[9.5,0]],['2026-05-02','18:30','야구','KBO','LG 트윈스','KT 위즈',5,3,0,[-1.5,0],[9.5,0]],['2026-05-03','18:30','야구','NPB','도쿄야쿠르트스왈로스','한신 타이거즈',1,0,0,null,null],['2026-06-03','18:30','야구','NPB','야쿠르트 스왈로스','한신 타이거즈',0,1,2,null,null],['2026-10-12','19:00','배구','KOVO컵여','GS칼텍스 서울Kixx','SOOP 수퍼스',3,0,0,null,null],['2026-11-14','16:00','배구','KOVO여','GS칼텍스 서울Kixx','SOOP 수퍼스',null,null,null,[-2.5,0],null]];
c.S=[['2026-04-10','','야구','KBO','KT 위즈','LG 트윈스',4,1,0,[-1.5,0],null],['2025-04-10','','야구','KBO','KT 위즈','LG 트윈스',4,1,0,null,null]];
run('V=r1386Build(R);r1497Fix(V);r1497Add(V,S)');const g=k=>J('V.T.get("'+k+'").g');
assert.deepEqual(g('야구|lg트윈스').map(x=>[x[0],x[5]]),[['2026-05-02',1],['2026-05-01',0],['2026-04-10',-1]]);assert.equal(g('야구|야쿠르트스왈로스').length,2);assert.equal(run('V.T.has("야구|도쿄야쿠르트스왈로스")'),false);assert.deepEqual(g('배구|soop수퍼스').map(x=>[x[3],x[4],x[5]]),[[0,3,-1]]);
assert.deepEqual(J('r1497N({r1497j:N},now)'),[[m('2027-01-02T10:00Z'),'보스턴','토론토']]);
// ESPN's closing numbers, nothing made up when they are missing
assert.deepEqual(L({items:[{provider:{name:'Draft Kings'},spread:-1.5,overUnder:6,homeTeamOdds:{close:{pointSpread:{american:'+1.5'}}},close:{total:{american:'o6.5'}}}]}),[1.5,6.5]);assert.equal(L({items:[]}),null);
console.log('r1497 ok');process.exit(0);
