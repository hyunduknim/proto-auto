// R1480: puts the look (lux.css, icons.cjs, num.woff2) into 자동마킹.js. node tools/design/build.cjs [--check]
const fs=require('fs'),path=require('path'),D=__dirname,F=path.join(D,'..','..','자동마킹.js');
const I=require('./icons.cjs'),font=fs.readFileSync(path.join(D,'num.woff2')).toString('base64');
let css=fs.readFileSync(path.join(D,'lux.css'),'utf8');
// one picture with all icons side by side: sixteen separate ones made the page slower to open
const K=Object.keys(I),svg="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 "+24*K.length+" 24' fill='none' stroke='#000' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'>"+K.map((k,i)=>"<path transform='translate("+24*i+" 0)' d='"+I[k].join('')+"'/>").join('')+"</svg>";
const url='url("data:image/svg+xml,'+encodeURIComponent(svg).replace(/%20/g,' ').replace(/%3D/g,'=').replace(/%3A/g,':').replace(/%2F/g,'/').replace(/%2C/g,',')+'")';
css=css.split('ICONS').join(url+' var(--ix) 0/'+100*K.length+'% 100% no-repeat');
const ic=K.map((k,i)=>'#'+k+'>i{--ix:'+(i*100/(K.length-1)).toFixed(4)+'%}').join('');
css="@font-face{font-family:ProtoNum;src:url(data:font/woff2;base64,@@NUM@@) format('woff2');font-weight:100 900;unicode-range:U+25,U+2B-2E,U+30-3A}"+ic+css;
// R1481: line drawings instead of colour emoji on the cards (Noto Emoji by Google, SIL OFL 1.1, only the ones the page uses). ⭕ ❌ ✅ 🔴 ⚠ keep their colours: they carry meaning
const emo=fs.readFileSync(path.join(D,'emoji.woff2')).toString('base64'),rng=fs.readFileSync(path.join(D,'emoji.range'),'utf8').trim();
css="@font-face{font-family:ProtoLine;src:url(data:font/woff2;base64,@@EMO@@) format('woff2');font-weight:100 900;unicode-range:"+rng+"}"+css;
css=css.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\s*\n\s*/g,'').replace(/\bX /g,'html[data-pt=lux] body .app ').replace(/\bY\b/g,'html[data-pt=lux] body');
css=css.replace('@@NUM@@',()=>font).replace('@@EMO@@',()=>emo); // last: the font text itself can hold a lone X or Y
const js='/* <r1480 css> written by tools/design/build.cjs, do not edit here */\nconst R1480CSS='+JSON.stringify(css)+';\n/* </r1480 css> */';
const s=fs.readFileSync(F,'utf8'),A='/* <r1480 css>',B='/* </r1480 css> */',a=s.indexOf(A),b=s.indexOf(B);if(a<0||b<a)throw Error('자동마킹.js has no r1480 block');
const o=s.slice(0,a)+js+s.slice(b+B.length);
if(process.argv[2]==='--check'){if(o!==s){console.error('자동마킹.js is behind tools/design');process.exit(1);}console.log('ok');}
else{fs.writeFileSync(F,o);console.log('css '+css.length+' bytes');}
