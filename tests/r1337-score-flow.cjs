// R1337 (owner 12/26 15:35): basketball score flow: whole game with a scale + one quarter score by score; the chart of quarter points is gone
const fs=require('fs'),A=require('assert'),path=require('path');const s=fs.readFileSync(path.join(__dirname,'../자동마킹.js'),'utf8');A(!s.includes('쿼터별 득점</div>'));
const i=s.indexOf('let r1337Z={}'),j=s.indexOf('/* R1322 (owner 12/26 08:18',i),c=s.slice(i,j);A(i>0&&j>i&&!/[`\\]/.test(c)&&!c.includes('$'+'{'));
const M=new Function("const e=v=>String(v).replace(/</g,'&lt;'),r1319C=['#ff7070','#33d6ff'],r804Render=()=>{};"+c+';return {r1337Q,r1337F,r1337Flow,Z:r1337Z};')();const fl=new Function(/function r1335Fl[^\n]+/.exec(s)[0]+';return r1335Fl;')();
/* Korean: quarters from the quarter scores, minutes from the feed, a quarter nobody saw has no steps */
const g={id:'ba1',live:true,sp:'농구',stx:'2쿼터',clock:'5분',per:[[23,14],[11,9]],gf:[[2,23,14,1],[2,23,16,2],[2,28,18,3],[2,28,21,4],[2,34,23,5]],feed:[{k:'s23-16',x:'🏀 2쿼터 2분 · DB 23:16'},{k:'q0',x:'⏸ 1쿼터 종료'}]};
let Q=M.r1337Q(g,null);A.strictEqual(Q.length,2);A(Q[0].no&&!Q[0].L.length);A.deepStrictEqual(Q[1].L,[[23,16,'2분'],[28,18,''],[28,21,''],[34,23,'']]);A.deepStrictEqual(Q[1].e,[34,23]);A.deepStrictEqual(M.r1337F(Q).M,[11,0]);
/* the board came on in the middle of a quarter: no big first step */
Q=M.r1337Q({per:[[20,18]],gf:[[1,14,15,1],[1,17,15,2],[1,20,18,3]],feed:[]},null);A(Q[0].cut);A.deepStrictEqual(Q[0].b,[14,15]);A.strictEqual(Q[0].L.length,2);A.strictEqual(M.r1337F(Q).ch,1);
/* NBA: seconds → quarter and time left; a basket at the buzzer belongs to the quarter that ends */
const m=[[24,3,0],[720,3,2],[731,3,4],[2880,5,4],[2900,5,6]];Q=M.r1337Q({per:[[3,2],[0,2],[0,0],[2,0],[0,2]]},m);A.deepStrictEqual(Q.map(q=>q.L.map(v=>v[2])),[['11:36','0:00'],['11:49'],[],['0:00'],['4:40']]);
const F=M.r1337F(Q);A.deepStrictEqual([F.M,F.ch,F.ti],[[3,1],3,0]);
/* every score of the chosen quarter is drawn once, all numbers are real */
for(const z of [0,1,2]){M.Z.ba1=z;const w=fl(g),h=M.r1337Flow(g,w.R,w.V,w.mx,null,'홈<','원정');A(!/NaN|undefined|Infinity/.test(h),h.match(/.{40}(NaN|undefined|Infinity).{20}/));A(h.includes('홈&lt;'));if(z===1)A(h.includes('중계 자료가 들어오기 전'));else A.strictEqual((h.split('득점 하나하나')[1].match(/<circle/g)||[]).length,4);}
const N={id:'nba1',live:true,per:[[3,2],[0,2],[0,0],[2,0],[0,2]]},h=M.r1337Flow(N,m,[[0,''],[720,''],[1440,''],[2160,''],[2880,'']],3180,m,'A','B');A(!/NaN|undefined/.test(h)&&h.includes('연장'));A.strictEqual(M.r1337Flow({id:'x',per:[],gf:[]},[],[],2400,null,'A','B'),'');
/* words-only scores do not wait for a picture */
A(s.includes('ev.every(v=>r1336Tx({...v,lv:1}))'));console.log('r1337 ok');
