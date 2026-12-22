const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../자동마킹.js','utf8');
const i=s.indexOf('const R1253={on:true};'),j=s.indexOf('/* one market block',i);assert(i>0&&j>i);assert(!s.slice(i,j).includes('\\'));
const f=new Function('r1251Hm','r1006When','r983Esc',s.slice(i,j)+';return r1253Svg;')(()=>'09:00',()=>'21(월) 09:00',x=>x);const n=Date.now();
const flat=f([{t:n-3600e3,v:[1.9,1.64]}],n-60000,1);assert(flat.includes('1.90')&&flat.includes('1.64')&&(flat.match(/<path/g)||[]).length===2&&!flat.includes('NaN'));
const mv=f([{t:n-7200e3,v:[1.79,1.73]},{t:n-3600e3,v:[1.85,1.68]}],n-60000,-1);assert((mv.match(/<circle/g)||[]).length===2);
assert(f([{t:n,v:[1.76,1.76,8]}],n,-1).split('<path').length===4);
const a=s.indexOf('const R1254={on:true};'),b=s.indexOf('function r1160Note(',a);assert(!s.slice(a,b).includes('\\'));
const g=new Function('r983Esc','r560N','r485FlowData','r1251Lab','r1235Sum','r1272Br',s.slice(a,b)+';return r1254Rep;')(x=>x,x=>x,()=>null,(f,l,n)=>l+n,()=>'글',x=>x);
const h=g({home:'가',away:'나',marketRows:[]},[{f:'MONEYLINE',no:1,ch:[{l:'승',o:1.9,pp:.47},{l:'패',o:1.64,pp:.53}]}],{sum:'x'});assert(h.includes('나 승')&&h.includes('53%')&&h.includes('class="w"')&&h.includes('<p>글</p>'));console.log('r1253 ok');
