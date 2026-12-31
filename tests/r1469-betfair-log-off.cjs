// R1469 (형님 12/31 "기록까지 지우기"): only the Pinnacle/Betfair comparison log goes — rows, picks, hit/miss and every other record stay byte for byte
const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const src=fs.readFileSync(path.join(__dirname,'..','자동마킹.js'),'utf8');
const i=src.indexOf('function r1469Wipe('),j=src.indexOf('\n/*',i);assert(i>0&&j>i);
const wipe=new Function(src.slice(i,j)+';return r1469Wipe;')();
const mk=log=>({round:152,markets:[{gmTs:'260152',no:7,marketFamily:'MONEYLINE',marked:true,representativeSelected:true,finalPick:'승',finalOdds:1.47,displayGrade:'추천',r771:{p:.6,pin:.602},r554:{ps:.6},...(log?{r1192:{pn:.602,bf:.602}}:{})},{gmTs:'260152',no:8,marketFamily:'TOTAL',line:210.5,marked:false,...(log?{r1192:null}:{})}],
settlementLedger:[{gmTs:'260152',no:7,pick:'승',odds:1.47,displayGrade:'추천',hit:true,ps:.6,score:'101:99',settlementStatus:'적중',alts:[{no:8}],...(log?{r1192:{pn:.602,bf:.602}}:{})},{gmTs:'260151',no:3,pick:'오버',odds:1.7,hit:false,settlementStatus:'낙첨',...(log?{r1192:null}:{})}],
settledCards:{gmTs:'260152',rows:[{no:7,pick:'승'}]},r806:{k:{at:1,f:{finalPick:'승'}}},r557Calib:{prob:{a:1}},r1049Perf:{x:{pk:{p:.58}}},r507Overseas:{books:{g:{ml:[['pinnacle',1.5,null,2.6],['betfair_ex_eu',1.52,null,2.7]]}}},...(log?{r1192L:{'260152:7':{pk:'승',pn:.602,bf:.602,at:1}},r1300Err:{err:'x'}}:{})});
const st=mk(true);assert.equal(wipe(st),5);
assert.equal(JSON.stringify(st),JSON.stringify(mk(false)),'everything else identical, Pinnacle/Betfair prices kept');
assert.equal(wipe(st),0,'second pass changes nothing');assert.equal(wipe(null),0);assert.equal(wipe({}),0);
// nothing writes or reads the log any more
const rest=src.slice(0,src.lastIndexOf('/* R1469',i))+src.slice(j);
assert(!/r1192|r1300Log|r1300Err|R1300\b/.test(rest),'no leftover user of the log');
assert(src.includes('try{r1469Wipe(state);}catch(_){}'),'runs before the marks are saved');
console.log('r1469 ok');
