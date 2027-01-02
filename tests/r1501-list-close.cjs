// R1501: the changed-pick list closes with its own button; a new change comes back.
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(require('path').join(__dirname,'..','자동마킹.js'),'utf8');
const i=s.indexOf('function r1501Seen(){'),seg=s.slice(i,s.indexOf('\n',s.indexOf('function r1370Top(){')));
const el={},mem={};let L=[{k:'a',t:'14:00',h:'A',a:'B',at:0}];
const P=new Function('document','localStorage','window','R1402','r1402List','r1402Key','r1402Pop','r1402New','r1370X','r1370Lb','r983Esc','r560N',seg+';return {top:r1370Top,close:r1501Close};')({getElementById:()=>el},{getItem:k=>mem[k]||null,setItem:(k,v)=>{mem[k]=v;}},{},{on:true},()=>L,r=>r.k,()=>{},()=>[],()=>null,()=>'픽',String,String);
P.top();assert(el.innerHTML.includes('r1501Close()'));P.close();assert.strictEqual(el.innerHTML,'');L=[...L,{k:'b',t:'16:00',h:'C',a:'D',at:0}];P.top();assert(el.innerHTML.includes('경기 1개')&&el.innerHTML.includes('C vs D'));console.log('r1501 ok');
