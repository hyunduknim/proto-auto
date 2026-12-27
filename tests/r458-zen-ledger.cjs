"use strict";
const fs=require("node:fs"),assert=require("node:assert/strict");
const src=fs.readFileSync("자동마킹.js","utf8").replace(/\bexport\s+class\s+ProtoStateDO\b/,"class ProtoStateDO").replace("export class R958Cache","class R958Cache").replace(/\bexport\s+default\s*\{[\s\S]*$/,"");
const {r365ApplyZentotoResults,r380ApplyZentotoFixtureFinals}=new Function("structuredClone","URL",src+"\nreturn {r365ApplyZentotoResults,r380ApplyZentotoFixtureFinals};")(structuredClone,URL);
const mk=(no,home,away,family,line,pick)=>({gmTs:"260121",no,date:"2026-10-13",time:"01:00",home,away,sport:"축구",marketFamily:family,line,marked:true,representativeSelected:true,finalPick:pick,finalOdds:1.7,choices:family==="TOTAL"?[{label:"언더",odds:1.7},{label:"오버",odds:1.8}]:[{label:"승",odds:1.7},{label:"무",odds:3.1},{label:"패",odds:3.4}],resultFinal:false});
const state=markets=>({round:121,gmTs:"260121",markets,settlementLedger:[],settledCards:{gmTs:"260121",rows:[]}});
const delayed=mk(7845,"알와슬","알아흘리","TOTAL",2.5,"언더");
const final={source:"ZENTOTO_LEGACY_FULLTIME",gmTs:"260121",no:7847,date:"2026-10-13",time:"01:00",home:"트락토르",away:"알샤말SC",marketFamily:"MONEYLINE",line:null,score:"1:1",terminal:true,fullTime:true};
const live={...final,no:7845,home:"알와슬",away:"알아흘리",marketFamily:"TOTAL",line:2.5,score:"0",terminal:false,fullTime:false};
const direct=state([mk(7847,"트락토르","알샤말SC","MONEYLINE",null,"무"),{...delayed}]);
assert.equal(r365ApplyZentotoResults(direct,[final,live],"260121").settled,1);
assert.equal(direct.settlementLedger.length,1);assert.equal(direct.settledCards.rows.length,1);assert.equal(direct.markets[1].resultFinal,false);
const fallback=state([mk(7849,"트락토르","알샤말SC","TOTAL",2.5,"언더"),{...delayed}]);
assert.equal(r380ApplyZentotoFixtureFinals(fallback,[final],"260121").settled,1);
assert.equal(fallback.markets[0].hit,true);assert.equal(fallback.settlementLedger.length,1);assert.equal(fallback.settledCards.rows.length,1);
assert.equal(r380ApplyZentotoFixtureFinals(fallback,[final],"260121").settled,0);
assert.equal(fallback.settlementLedger.length,1);assert.equal(fallback.markets[1].resultFinal,false);
assert.equal(direct.markets[0].finalPick,"무");assert.equal(fallback.markets[0].finalPick,"언더");assert.equal(delayed.finalOdds,1.7);
/* R1133: a 0:0 from this feed is never graded (fake 0:0 at the final whistle) — Betman's official result settles it */
const z=state([mk(7847,"트락토르","알샤말SC","MONEYLINE",null,"무")]);assert.equal(r365ApplyZentotoResults(z,[{...final,score:"0:0"}],"260121").settled,0);assert.equal(z.markets[0].resultFinal,false);
const z2=state([mk(7849,"트락토르","알샤말SC","TOTAL",2.5,"언더")]);assert.equal(r380ApplyZentotoFixtureFinals(z2,[{...final,score:"0:0"}],"260121").settled,0);
/* R1361: a 핸디 row with the line already added ("2:0" on a +2 line) is the same fake 0:0 */
const z3=state([mk(388,"코번트리","첼시","HANDICAP",2,"승")]),hr={...final,no:388,home:"코번트리",away:"첼시",marketFamily:"HANDICAP",line:2,score:"2:0"};assert.equal(r365ApplyZentotoResults(z3,[hr],"260121").settled,0);assert.equal(z3.markets[0].resultFinal,false);
const z4=state([mk(388,"코번트리","첼시","HANDICAP",-1,"패")]);assert.equal(r365ApplyZentotoResults(z4,[{...hr,line:-1,score:"-1:0"}],"260121").settled,0);
const z5=state([mk(388,"코번트리","첼시","HANDICAP",2,"승")]);assert.equal(r365ApplyZentotoResults(z5,[{...hr,score:"3:3"}],"260121").settled,1);assert.equal(z5.markets[0].hit,false);

console.log("PASS R458 direct and fixture fallback history, nonfinal safety, idempotence, immutable picks");
