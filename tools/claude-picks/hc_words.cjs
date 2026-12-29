// R1400 (형님 12/29): written analyses use one handicap form — "<고른 팀> -9.5 마핸" / "<고른 팀> +7.5 플핸".
// perf.sh runs every entry through this before saving, with the same code the site uses (taken from 자동마킹.js), so an old form never gets stored.
const fs=require('fs'),path=require('path');const s=fs.readFileSync(path.join(__dirname,'..','..','자동마킹.js'),'utf8');
const i=s.indexOf('const R1400={on:true};const R1400_STOP'),j=s.indexOf('function r957FixAll');
module.exports.fix=i>0&&j>i?(k,v)=>new Function(s.slice(i,j)+';return r1400Pub;')()({[k]:v})[k]:(k,v)=>v;
