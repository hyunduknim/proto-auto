// R1085: expert odds card — fair price, price verdict, value/safe/sharp/avoid picks
const fs=require('node:fs'),assert=require('node:assert/strict');const s=fs.readFileSync('자동마킹.js','utf8');
assert.ok(s.includes('const R1085={on:true,minP:.35,fairOk:-.06,sharp:.02};'));
assert.ok(s.includes('function r1077Odds(m){if(R1085.on)return r1085Odds(m);'));
assert.ok(s.includes('function r1077Chip(m){if(R1085.on)return r1085Chip(m);'));
const i=s.indexOf('const INDEX=`'),blk=s.slice(s.indexOf('const R1085='),s.indexOf('function r558Summary(m){'));assert.ok(!blk.includes('`')&&!blk.includes('${'));
// pick logic
const f=new Function(blk.replace(/^const R1085=/,'var R1085=')+';return {r1085Pick,r1085Tag};')();
const L=[{lab:'A',o:1.5,f:.66,v:1.5*.66-1,sh:.03},{lab:'B',o:2.6,f:.34,v:2.6*.34-1,sh:-.03},{lab:'U',o:2.04,f:.5,v:.02,sh:null},{lab:'O',o:1.7,f:.5,v:-.15,sh:null}];
const P=f.r1085Pick(L);assert.equal(P.safe.lab,'A');assert.equal(P.val.lab,'U');assert.equal(P.shp.lab,'A');assert.equal(P.avoid.lab,'O');
assert.equal(f.r1085Tag(.02)[1],'g');assert.equal(f.r1085Tag(-.04)[1],'m');assert.equal(f.r1085Tag(-.1)[1],'b');
console.log('r1085 ok');
