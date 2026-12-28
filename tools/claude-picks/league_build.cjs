// R1389: checks the written articles and joins them with the worked-out tables (see league.sh). Prints {league: entry}
const fs=require('fs'),[,,P,T]=process.argv,A=JSON.parse(fs.readFileSync(P,'utf8')),D=JSON.parse(fs.readFileSync(T,'utf8')),K={nba:'nba',nhl:'nhl',epl:'eng.1',ch:'eng.2'},bad=[],out={},now=process.env.R1389_NOW?Date.parse(process.env.R1389_NOW):Date.now();
if(now-Date.parse(D.at)>12*36e5)bad.push('tables.json 이 12시간 넘게 지났습니다: league_data.sh 를 다시 돌려 주세요');
const HARD=/본전|제값|마진|커버|백투백|%p|넷 ?레이팅|세트피스|클린시트|xG|패스하|쉬어 ?가|쉬는 ?게|https?:|—/;
for(const [k,a] of Object.entries(A)){const d=K[k]&&D.L[K[k]],w=[];if(!d){bad.push(k+': 리그 이름이나 자료 없음');continue;}const M=new Map(d.tb.map((r,i)=>[r[0],[i+1,...r]])),len=(s,x,y)=>typeof s==='string'&&s.trim().length>=x&&s.length<=y;
if(!len(a.h,10,60))w.push('h 10~60자');if(!Array.isArray(a.flow)||a.flow.length<1||a.flow.length>3||a.flow.some(s=>!len(s,30,220)))w.push('flow 1~3문단, 문단마다 30~220자');
const side=n=>{const L=a[n];if(!Array.isArray(L)||L.length<2||L.length>4){w.push(n+' 2~4팀');return [];}return L.map(x=>{const r=M.get(x[0]);if(!r){w.push(n+': 표에 없는 팀 '+x[0]);return null;}if(!len(x[1],40,230))w.push(x[0]+' 이유 40~230자 (지금 '+String(x[1]||'').length+')');return [x[0],r[0]+'위 · '+r[4]+' · 최근 '+d.N+'경기 '+r[5]+' · '+r[6],x[1]];});};
const up=side('up'),dn=side('dn');if(!Array.isArray(a.tip)||a.tip.length<3||a.tip.length>5||a.tip.some(s=>!len(s,20,170)))w.push('tip 3~5개, 20~170자');if(!Array.isArray(a.src)||new Set(a.src).size<3)w.push('src 서로 다른 출처 3개 이상');
const t=JSON.stringify([a.h,a.flow,a.up,a.dn,a.tip,a.brk||'']).match(new RegExp(HARD.source,'g'));if(t)w.push('빼거나 쉬운 말로: '+[...new Set(t)].join(', '));
const idle=d.next?(Date.parse(d.next)-now)/864e5:99;if(idle>5&&!a.brk)w.push('다음 경기까지 5일 넘게 남았습니다: brk 에 휴식기라고 한 줄 적어 주세요');if(a.brk&&!len(a.brk,8,90))w.push('brk 8~90자');
if(w.length)bad.push(k+' → '+w.join(' / '));out[k]={at:new Date(now).toISOString(),last:d.last,h:a.h,flow:a.flow,up,dn,tip:a.tip,src:a.src,...(a.brk?{brk:a.brk}:{}),N:d.N,q:d.q,...(Object.keys(d.cut||{}).length?{cut:d.cut}:{}),tb:d.tb};}
if(bad.length){console.error('고쳐 주세요:\n'+bad.join('\n'));process.exit(1);}process.stdout.write(JSON.stringify(out));
