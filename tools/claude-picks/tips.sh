#!/bin/bash
# R1095 (owner 12/9 21:41 "클로드가 사이트에 경기전점검에 나중에 만들어줘") — 💡 클로드 경기 전 팁 on the site's ⚠️ 경기 전 점검.
# usage: tips.sh <tips.json>   merges into picks.json "tips" on the claude-picks branch (entries older than yesterday dropped).
# tips.json = {"<gmTs>|<home>|<away>": {"d":"YYYY-MM-DD","t":"HH:MM","lg":"UCL","h":"<home>","a":"<away>",
#   "tip":"도르트문트 -1 패","o":1.48,"p":0.64,"lv":"강추|추천|소액|패스","why":"한두 문장 (결장·흐름·확률)","chk":"경기 전 확인할 것 (선택)"}}
# home/away exactly as the slate shows them. lv: 강추 = 63%+ and nothing against it, 추천 = 58%+, 소액 = 53–58%, 패스 = no side worth it.
set -euo pipefail
P=$(readlink -f "$1"); H=$(cd "$(dirname "$0")" && pwd); W=$(mktemp -d)
ORIGIN=$(cd "$H/../.." && git remote get-url origin)
git clone -q --depth 1 -b claude-picks "$ORIGIN" "$W/b"
node -e '
const fs=require("fs");const [pf,cf]=process.argv.slice(1);const a=JSON.parse(fs.readFileSync(pf,"utf8"));const c=JSON.parse(fs.readFileSync(cf,"utf8"));const bad=[];
for(const [k,v] of Object.entries(a)){if(!/^\d{6}\|[^|]+\|[^|]+$/.test(k)||!v||!/^\d{4}-\d\d-\d\d$/.test(v.d||"")||!/^\d\d:\d\d$/.test(v.t||"")||!String(v.tip||"").trim()||!["강추","추천","소액","패스"].includes(v.lv)||(v.lv!=="패스"&&!(Number(v.o)>1&&Number(v.p)>0&&Number(v.p)<1)))bad.push(k);v.at=new Date().toISOString();}
if(bad.length){console.error("bad entries: "+bad.join(", "));process.exit(1);}
const y=new Date(Date.now()+9*3600e3-86400e3).toISOString().slice(0,10);const o=Object.assign({},c.tips||{},a);for(const k of Object.keys(o))if(o[k].d&&o[k].d<y)delete o[k];c.tips=o;c.updatedAt=new Date().toISOString();
fs.writeFileSync(cf,JSON.stringify(c,null,1)+"\n");console.log("tips: "+Object.keys(o).length);' "$P" "$W/b/picks.json"
cd "$W/b"; git add picks.json
git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -qm "클로드 경기 전 팁

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
for i in 1 2 3; do git push -q "$ORIGIN" HEAD:claude-picks && break; git pull -q --rebase "$ORIGIN" claude-picks; done
echo "published $(git rev-parse --short HEAD)"
