// R1130: overseas-odds credits are paced through the KST day; far games refresh less often when spending runs ahead.
const fs=require('fs'),assert=require('assert');const src=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const grab=n=>{const a=src.indexOf('function '+n+'(');assert(a>=0,n);let d=0,i=src.indexOf('{',a);for(;i<src.length;i++){if(src[i]==='{')d++;else if(src[i]==='}'&&--d===0)break;}return src.slice(a,i+1);};
const f=new Function(`${grab('kstDateFromMs')}${grab('r564Rich')}${grab('r1130Ahead')}const R507={refetchMs:3600000};${grab('r507GameFresh')}return {r1130Ahead,r507GameFresh};`)();
const now=Date.parse('2026-12-12T09:45:00+09:00');
const st=(spent)=>({budget:{day:'2026-12-12',daily:630,spent,remaining:12622},markets:{}});
assert.strictEqual(f.r1130Ahead(st(630),now),true,'all spent by 09:45 is ahead of pace');
assert.strictEqual(f.r1130Ahead(st(200),now),false,'200 of 630 by 09:45 is on pace');
assert.strictEqual(f.r1130Ahead({budget:{day:'2026-12-11',daily:630,spent:630,remaining:1}},now),false,'yesterday\'s total does not count');
assert.strictEqual(f.r1130Ahead({budget:{day:'2026-12-12',spent:5}},now),false,'no cap known yet');
// a game 8h away, checked 90 min ago: due when on pace, not due when ahead
const g={kick:now+8*3600000,markets:[{gmTs:'1',no:1}]};
const S=sp=>{const s=st(sp);s.markets['1:1']={at:now-90*60000,kick:g.kick};return s;};
assert.strictEqual(f.r507GameFresh(S(200),g,now),false,'on pace: hourly');
assert.strictEqual(f.r507GameFresh(S(630),g,now),true,'ahead: 4h');
// a game 1h away is always refreshed every 10 min
const g2={kick:now+3600000,markets:[{gmTs:'1',no:2}]};const s2=st(630);s2.markets['1:2']={at:now-15*60000,kick:g2.kick};
assert.strictEqual(f.r507GameFresh(s2,g2,now),false,'near kick-off unchanged');
assert(src.includes('if(r1130Ahead(store,now))return null;/* R1130 */'),'boost waits when ahead');
assert(src.includes('b.daily=daily;'));
console.log('r1130 ok');
