#!/bin/bash
# R1049 (owner 11/29 16:30 "경기력분석에 전경기를 클로드가 경기력 데이터분석을 철저하게 디테일하게 다시 만들어줘")
# usage: perf.sh <perf.json>
# Merges Claude's written 경기력 분석 into picks.json "perf" on the claude-picks branch. perf.json =
# {"<gmTs>|<home>|<away>": {"d":"YYYY-MM-DD","rows":[["📈 최근 흐름","한 줄"],...5-7],"sum":"자세한 결론 (여러 문장, 줄바꿈 \n 가능)","how":[["일반승","..."],["핸디","..."],["언오버","..."]],"edge":"홈|원정|비슷","fit":"최종 추천 한 줄"}}
# home/away exactly as the slate shows them. Entries older than yesterday are dropped.
# R1161 (from 12/16 10:00 KST): Betman entries also carry "pk":{"f":"MONEYLINE|HANDICAP|TOTAL","ln":<Betman line or null>,"l":"승|무|패|오버|언더","p":0.xx,"s":"강|중|약"} = the Claude pick of this analysis; the site uses it for the ⭐ 경기분석 per-game pick.
set -euo pipefail
P=$(readlink -f "$1"); H=$(cd "$(dirname "$0")" && pwd); W=$(mktemp -d)
ORIGIN=$(cd "$H/../.." && git remote get-url origin)
git clone -q --depth 1 -b claude-picks "$ORIGIN" "$W/b"
node -e '
const fs=require("fs");const [pf,cf]=process.argv.slice(1);const a=JSON.parse(fs.readFileSync(pf,"utf8"));const c=JSON.parse(fs.readFileSync(cf,"utf8"));const bad=[];
for(const [k,v] of Object.entries(a)){if(!/^\d{6}\|[^|]+\|[^|]+$/.test(k)||!v||!/^\d{4}-\d\d-\d\d$/.test(v.d||"")||!Array.isArray(v.rows)||v.rows.length<3||v.rows.some(r=>!Array.isArray(r)||r.length!==2||!String(r[1]).trim())||!String(v.sum||"").trim())bad.push(k);if(v.pk!==undefined&&(!v.pk||!["MONEYLINE","HANDICAP","TOTAL"].includes(v.pk.f)||!["승","무","패","오버","언더"].includes(v.pk.l)||!(Number(v.pk.p)>0&&Number(v.pk.p)<1)))bad.push(k+" (pk)");v.at=new Date().toISOString();}
/* R1265 (형님 12/22 11:42 "3가지 다" — 외국인·아시아쿼터 선수 확인): on 12/21 하나은행–신한은행 the analysis and the 18:15 re-check both said "새 소식 없음" while 신한 new Asian-quarter player 델라로사 made her debut and 신한 won 72-47. KBL·WKBL·V-리그 games: a NEW entry needs a "🧩 외국인 선수" row, and a new or changed `lu` must say what the 외국인·아시아쿼터 check found. */
const KR=/KCC|세이커스|나이츠|스카이거너스|프로미|소닉붐|피버스|레드부스터스|가스공사|썬더스|하나은행|신한은행|우리은행|삼성생명|BNK|KB ?스타즈|대한항공|현대캐피탈|우리카드|한국전력|OK저축은행|삼성화재|KB손해보험|GS칼텍스|도로공사|흥국생명|현대건설|IBK기업은행|SOOP|레드스파크스/,need=[];
for(const [k,v] of Object.entries(a)){const q=k.split("|");if(!v||!(v.d>="2026-12-22")||!KR.test(q[1]||"")||!KR.test(q[2]||""))continue;const old=(c.perf||{})[k];if(!old&&!(v.rows||[]).some(r=>/외국인/.test(String(r&&r[0]))))need.push(k+" → row [\"🧩 외국인 선수\", …]");const lu=v.lu,o=old&&old.lu;if(lu&&(!o||o.at!==lu.at||o.txt!==lu.txt)&&!/외국인|아시아쿼터/.test(String(lu.txt||"")))need.push(k+" → lu.txt");}
if(need.length){console.error("외국인·아시아쿼터 확인이 빠졌습니다 (R1265, PROCEDURE.md): "+need.join(", ")+" — search each team by name for 외국인·아시아쿼터 선수 교체·합류·데뷔·복귀·결장 in the last 7 days, then write what you found (or 변동 없음 with the player names).");process.exit(1);}
/* R1306 (형님 12/25 03:15 "팩트체크하고 너무긴글말고 핵심글로만") — replaces the R1271/R1273 lengths: a NEW entry from 12/25 on is short, in plain words and names where its facts were checked. */
const thin=[];for(const [k,v] of Object.entries(a)){if(!v||!(v.d>="2026-12-25")||(c.perf||{})[k])continue;const s=String(v.sum||""),R=(v.rows||[]).map(r=>String(r&&r[0])),nl=k.startsWith("000000|"),all=s+" "+JSON.stringify([v.rows,v.how,v.fit]),w=[];if(s.length<180||s.length>450)w.push("글 "+s.length+"자 → 200~420자");if(!s.includes("배당 전문가 시각"))w.push("배당 전문가 시각 문단");const hard=all.match(/본전|제값|짜다|짠 |짭니다|후한|마진|커버|백투백|%p/g);if(hard)w.push("어려운 말 빼기: "+[...new Set(hard)].join("·"));if(R.length<6)w.push("표 "+R.length+"줄 → 6줄 이상");if(nl&&!R.some(x=>/골리/.test(x)))w.push("🥅 선발 골리 줄");if(!R.some(x=>/변수/.test(x)))w.push("🚨 변수 줄 (R1303)");if(!Array.isArray(v.fc)||!v.fc.length)w.push("fc = 사실 확인한 곳");if(v.pk&&v.pk.p&&!s.includes(Math.round(v.pk.p*100)+"%"))w.push("글에 픽 확률 "+Math.round(v.pk.p*100)+"%");if(w.length)thin.push(k+" → "+w.join(", "));}
if(thin.length){console.error("분석 글을 고쳐 주세요 (R1306, PROCEDURE.md): "+thin.join(" / ")+" — short, plain, checked facts only.");process.exit(1);}
/* R1307 (형님 12/25 03:27 "선발명단바뀐뒤 추천픽이바뀌면 바꼈다고 글로 만들어줘"): a NEW lineup check that changes the pick says why in one plain line */
const nw=[];for(const [k,v] of Object.entries(a)){const L=v&&v.lu,q=L&&L.pk,o=((c.perf||{})[k]||{}).lu;if(!L||!L.ch||!q||!v.pk||!(v.d>="2026-12-25")||(o&&o.at===L.at&&o.txt===L.txt))continue;if(q.f===v.pk.f&&String(q.l)===String(v.pk.l)&&Number(q.ln||0)===Number(v.pk.ln||0))continue;const y=String(L.why||"");if(y.length<10||y.length>110||/본전|제값|짭|후한|마진|커버|백투백|%p/.test(y))nw.push(k+" → lu.why ("+y.length+"자)");}
if(nw.length){console.error("픽이 바뀐 이유를 쉬운 한 줄로 적어 주세요 (R1307, PROCEDURE.md): "+nw.join(", ")+" — lu.why: 누가 빠지거나 돌아와서, 또는 배당이 어떻게 움직여서 바꿨는지 쉬운 한 문장(10~110자)");process.exit(1);}
/* R1345 (형님 12/27 08:02 "진행") + R1346 (09:11 "알아서 제대로 고쳐"): kinds of Claude picks that miss. ⭐ picks 12/16~12/27: 축구 언오버 19/31 (61%), 축구 핸디 16/36 (44%, said 59%), 축구 원정 일반승 4/12, 축구 홈 일반승 23/41 (56%); NBA 언오버 12/18, NBA 핸디 16/30, NBA 홈 일반승 7/14, NBA 원정 일반승 7/10. A NEW pick of a weak kind needs "alt": one line with the 언오버 chance and why it was not taken. */
const NB=/호크스|셀틱스|네츠|호네츠|불스|캐벌리어스|매버릭스|너게츠|피스톤스|워리어스|로키츠|페이서스|클리퍼스|레이커스|그리즐리스|히트|벅스|팀버울브스|펠리컨스|닉스|썬더|매직|76s|세븐티식서스|선즈|블레이저스|킹스|스퍼스|랩터스|재즈|위저즈/,wk=[],un=[];for(const [k,v] of Object.entries(a)){if(!v||!(v.d>="2026-12-27")||k.startsWith("000000|"))continue;const h=k.split("|"),nba=NB.test(h[1])&&NB.test(h[2])&&!KR.test(h[1]),soc=!nba&&/\d+승 ?\d+무/.test(JSON.stringify(v.rows)),old=(c.perf||{})[k]||{},sm=(p,q)=>!!p&&!!q&&p.f===q.f&&p.l===q.l&&Number(p.ln||0)===Number(q.ln||0);
const kind=q=>{const p=Number(q.p)||0;if(nba)return q.f==="MONEYLINE"&&q.l==="승"?"NBA 홈팀 일반승":q.f==="HANDICAP"&&p<.57?"NBA 핸디 57% 미만":"";if(soc&&p<.55)return "축구 55% 미만";if(soc)return q.f==="MONEYLINE"&&q.l==="패"?"축구 원정팀 일반승":q.f==="MONEYLINE"&&q.l==="승"&&p<.60?"축구 홈팀 일반승 60% 미만":q.f==="HANDICAP"&&p<.62?"축구 핸디 62% 미만":"";return "";};
for(const [n,q] of [["pk",v.pk],["lu.pk",v.lu&&v.lu.ch&&v.lu.pk]]){if(!q)continue;const w=kind(q);if(!w||sm(q,old.pk)||sm(q,old.lu&&old.lu.pk)||(n==="lu.pk"&&sm(q,v.pk)))continue;const y=String(v.alt||"");if(y.length<15||!/(언더|오버|언오버).{0,12}\d\d ?%/.test(y))wk.push(k+" "+n+" ("+w+")");}
const L=v.lu,ol=old.lu;if(nba&&L&&(!ol||ol.at!==L.at||ol.txt!==L.txt)){if(/못 ?읽|확인 ?못|확인 ?실패|미정/.test(String(L.txt||""))&&/못 ?읽|확인 ?못|확인 ?실패/.test(String(L.txt||""))&&!String(L.unc||"").trim())un.push(k);}}
if(wk.length){console.error("잘 안 맞는 종류의 픽입니다 (R1345·R1346, PROCEDURE.md): "+wk.join(", ")+" — first work out this game\x27s 언오버 chance at Betman\x27s line. 언더 or 오버 at 55%+ (NBA 52%+) with odds over 1.31 → take it. Otherwise keep the best pick with an honest p and add \"alt\":\"언더 NN%라서 … 한 줄\". Never raise p to get past this.");process.exit(1);}
if(un.length){console.error("새 결장 명단을 못 읽은 경기입니다 (R1346): "+un.join(", ")+" — try the report again; if it still cannot be read, set lu.unc = the undecided key players (e.g. \"워싱턴 데이비스\"; the card then says 출전 확인 안 됨 · 쉬어가기), and lower p by .05 in lu.pk.");process.exit(1);}
if(bad.length){console.error("bad entries: "+bad.join(", "));process.exit(1);}
const y=new Date(Date.now()+9*3600e3-86400e3).toISOString().slice(0,10);const o=Object.assign({},c.perf||{},a);for(const k of Object.keys(o))if(o[k].d&&o[k].d<y)delete o[k];c.perf=o;c.updatedAt=new Date().toISOString();
fs.writeFileSync(cf,JSON.stringify(c,null,1)+"\n");console.log("perf entries: "+Object.keys(o).length);' "$P" "$W/b/picks.json"
cd "$W/b"; git add picks.json
git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -qm "클로드 경기력 분석

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
for i in 1 2 3; do git push -q "$ORIGIN" HEAD:claude-picks && break; git pull -q --rebase "$ORIGIN" claude-picks; done
echo "published $(git rev-parse --short HEAD)"
