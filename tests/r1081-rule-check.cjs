// R1081: 모의 검증 summary
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const i=s.indexOf('function r1081Pub(state){'),j=s.indexOf('\nfunction ',i+5);const f=new Function('r561Gone','r1059Wc',s.slice(i,j)+';return r1081Pub;')(()=>false,()=>false);
const o=f({settlementLedger:[{gmTs:'260130',no:1,pick:'승',hit:true,odds:1.5,marketFamily:'MONEYLINE',sport:'축구'},{gmTs:'260130',no:1,pick:'승',hit:true,odds:1.5,marketFamily:'MONEYLINE',sport:'축구'}],r1037:{L:{a:{n:{st:'hit',src:'베트맨',p:.6,why:[],leg:{odds:1.4}}}}},r834K:{a:{k:{p:.5,o:1.8}}},r662Res:{k:{st:'hit'}}});
assert.strictEqual(o.site.fam['일반승'].n,1,'dedupe');assert.strictEqual(o.newCalc.bet.n,1);assert.strictEqual(o.newCalc.drop.n,1,'.6-.06<.575 dropped');assert.strictEqual(o.ana.b45.hit,1);
assert(s.includes("(R1268.on?'':r1081Html(st))+r1037Html(st)+"));console.log('r1081 ok');
