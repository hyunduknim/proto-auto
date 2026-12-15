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
if(bad.length){console.error("bad entries: "+bad.join(", "));process.exit(1);}
const y=new Date(Date.now()+9*3600e3-86400e3).toISOString().slice(0,10);const o=Object.assign({},c.perf||{},a);for(const k of Object.keys(o))if(o[k].d&&o[k].d<y)delete o[k];c.perf=o;c.updatedAt=new Date().toISOString();
fs.writeFileSync(cf,JSON.stringify(c,null,1)+"\n");console.log("perf entries: "+Object.keys(o).length);' "$P" "$W/b/picks.json"
cd "$W/b"; git add picks.json
git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -qm "클로드 경기력 분석

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
for i in 1 2 3; do git push -q "$ORIGIN" HEAD:claude-picks && break; git pull -q --rebase "$ORIGIN" claude-picks; done
echo "published $(git rev-parse --short HEAD)"
