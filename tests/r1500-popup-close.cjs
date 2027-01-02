// R1500: both popups keep their close button in sight (fixed header) and have a second one at the bottom.
const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(require('path').join(__dirname,'..','자동마킹.js'),'utf8');
const f=s.slice(s.indexOf('function r1402Pop(){'),s.indexOf('const R1403='));assert(/class="h" style="position:sticky;top:0/.test(f));assert.strictEqual(f.split('onclick="r1402Close()"').length,3);
const g=s.slice(s.indexOf('function r1462Render(){'),s.indexOf('function r1370Top('));assert.strictEqual(g.split('onclick="r1462Close()"').length,3);assert(s.includes('#r1462Pop .h{position:sticky;top:0'));console.log('r1500 ok');
