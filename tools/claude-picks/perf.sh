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
/* R1271 (형님 12/22 23:39 "전종목 전부 다 경기력분석 배당분석 꼼꼼하고 디테일하게") + R1273 (23:49 "사용량 너무많이 안나오게 … 분석글 핵심만 나오게 너무 줄이진 말고 적당량글로"): a NEW entry of any sport from 12/23 on must be middle-sized — not thin, not long. Lines not out yet (미발표) excuse the 배당 part. */
const thin=[];for(const [k,v] of Object.entries(a)){if(!v||!(v.d>="2026-12-23")||(c.perf||{})[k])continue;const s=String(v.sum||""),i=s.indexOf("배당 전문가 시각"),o=i>=0?s.slice(i):"",g=(i>=0?i:s.length),R=(v.rows||[]).map(r=>String(r&&r[0])),nl=k.startsWith("000000|"),wait=/미발표/.test(s+JSON.stringify(v.how||""));const w=[],lo=nl?280:350;if(g<lo)w.push("경기력 부분 "+g+"자 → "+lo+"자 이상");if(s.length>950)w.push("전체 "+s.length+"자 → 핵심만 남겨 900자 이하");if(R.length<6)w.push("표 "+R.length+"줄 → 6줄 이상");if(!wait){if(o.length<110)w.push("배당 부분 "+o.length+"자 → 110자 이상");if(!/본전/.test(o))w.push("배당 부분에 본전 숫자");if(!R.some(x=>/배당/.test(x)))w.push("💹 배당 줄");}if(nl&&!R.some(x=>/골리/.test(x)))w.push("🥅 선발 골리 줄");if(v.d>="2026-12-25"&&!R.some(x=>/변수/.test(x)))w.push("🚨 변수 줄 (R1303)");if(w.length)thin.push(k+" → "+w.join(", "));}
if(thin.length){console.error("분석 분량을 맞춰 주세요 (R1271/R1273, PROCEDURE.md): "+thin.join(" / ")+" — key facts only, no filler, no made-up numbers, no extra lookups just for length.");process.exit(1);}
if(bad.length){console.error("bad entries: "+bad.join(", "));process.exit(1);}
const y=new Date(Date.now()+9*3600e3-86400e3).toISOString().slice(0,10);const o=Object.assign({},c.perf||{},a);for(const k of Object.keys(o))if(o[k].d&&o[k].d<y)delete o[k];c.perf=o;c.updatedAt=new Date().toISOString();
fs.writeFileSync(cf,JSON.stringify(c,null,1)+"\n");console.log("perf entries: "+Object.keys(o).length);' "$P" "$W/b/picks.json"
cd "$W/b"; git add picks.json
git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -qm "클로드 경기력 분석

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
for i in 1 2 3; do git push -q "$ORIGIN" HEAD:claude-picks && break; git pull -q --rebase "$ORIGIN" claude-picks; done
echo "published $(git rev-parse --short HEAD)"
