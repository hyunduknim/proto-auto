// R1495: 마감 배당 비교 opens its games on a tap; counts and lists agree.
const fs=require('fs'),assert=require('assert'),p=require('path').join(__dirname,'..','자동마킹.js');const src=fs.readFileSync(p,'utf8');
const a=src.indexOf('const r1495O={}'),b=src.indexOf('function r1370Money(){',a),seg=src.slice(a,b);assert(!/`|\$\{|\\/.test(seg));
const H=new Function('r983Esc','r560N','r1201Lab',seg+';return {r1495Html,r1495T};')(x=>String(x),x=>x,(q)=>q.f+q.l);
const X={cvL:[{d:'2027-01-02',t:'00:00',h:'가',a:'나',f:'TOTAL',ln:3.5,l:'언더',o:1.56,w:'u',c:[.57,.59],st:'miss',sc:'7:1'},{d:'2027-01-02',t:'00:00',h:'다',a:'라',f:'MONEYLINE',l:'승',o:1.5,w:'d',c:[.6,.58],st:'hit'}]},c={u:[1,1,0],d:[1,1,1],s:[0,0,0]},f=(t,q)=>t+q[0];
let h=H.r1495Html(X,c,2,f);assert.strictEqual((h.match(/<details/g)||[]).length,3);assert(h.includes('57.0%')&&h.includes('59.0%')&&h.includes('7:1'));assert(!/<details[^>]* open/.test(h));H.r1495T('u',{open:true});assert(/<details[^>]* open data-k="u"/.test(H.r1495Html(X,c,2,f)));assert(!H.r1495Html({}, {},0,f).includes('<details'));
const i=src.indexOf('function r1370Pub(state,B){');assert(/cv,cvL/.test(src.slice(i,i+4000)));console.log('r1495 ok');
