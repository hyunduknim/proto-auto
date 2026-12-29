// R1430: puts the logo list (teams.txt, leagues.txt) and client.js into the page inside 자동마킹.js. node tools/logos/build.cjs [--check]
const fs=require('fs'),path=require('path'),D=__dirname,F=path.join(D,'..','..','자동마킹.js'),rd=f=>fs.readFileSync(path.join(D,f),'utf8').split('\n').map(x=>x.trim()).filter(x=>x&&x[0]!=='#');
const seen=new Map();let g='',T='';
for(const l of rd('teams.txt')){const m=/^\[(\w+)\]/.exec(l);if(m){g=m[1];T+='['+g+']';continue;}const i=l.indexOf('=',l.startsWith('u:')?l.lastIndexOf('=')-1:0),c=l.slice(0,i),N=l.slice(i+1);if(!g||i<1||/[;[\]'"`\\$]/.test(l))throw Error('이 줄을 못 읽습니다: '+l);for(const n of N.split('|')){const k=g+'|'+n.replace(/\s/g,'');if(seen.has(k))throw Error('두 번 적힌 팀: '+n);seen.set(k,c);}T+=c+'='+N+';';}
const L=rd('leagues.txt').join(';');if(/['"`\\$]/.test(L))throw Error('leagues.txt');
const js='/* <r1430 client> written by tools/logos/build.cjs, do not edit here */\n'+fs.readFileSync(path.join(D,'client.js'),'utf8').trim().replace('__TEAMS__',()=>"'"+T+"'").replace('__LEAGUES__',()=>"'"+L+"'")+'\n/* </r1430 client> */';
if(/[`\\]|\$\{/.test(js))throw Error('client.js: backtick, backslash or ${ would break the page');
const s=fs.readFileSync(F,'utf8'),A='/* <r1430 client>',B='/* </r1430 client> */',a=s.indexOf(A),b=s.indexOf(B);if(a<0||b<a)throw Error('자동마킹.js has no r1430 block');
const o=s.slice(0,a)+js+s.slice(b+B.length);if(process.argv[2]==='--check'){if(o!==s){console.error('자동마킹.js is not built from tools/logos');process.exit(1);}console.log('ok',seen.size,'names');}else{fs.writeFileSync(F,o);console.log('built',seen.size,'names,',js.length,'letters');}
