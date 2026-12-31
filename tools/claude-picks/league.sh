#!/bin/bash
# R1389 📰 리그 분석 (형님 12/29 06:05 "리그별 분석 … NBA NHL EPL 챔피언쉽 이정도만"). usage: league.sh <articles.json> [tables.json=/tmp/league/tables.json]
# articles.json = {"nba"|"nhl"|"epl"|"ch"|"laliga"|"ligue1": {"h":"한 줄 제목","nw":["지난 글 뒤에 새로 생긴 일",…2~4],"flow":["문단",…1~3],"up":[["팀 이름","이유"],…2~4],"dn":[…2~4],"tip":["조심할 점",…3~5],"src":["출처 이름",…3+],"brk":"휴식기면 한 줄 (선택)"}}
# A league with no finished game since its last article: {"epl":"keep"} keeps the words and renews the table, next games and check time.
# The record, last games and streak beside each team, the table and the league numbers come from tables.json (league_data.sh), never by hand.
# Only the leagues in the file are replaced. Written to league.json on the claude-picks branch (its own file, so picks.json is never touched).
set -euo pipefail
P=$(readlink -f "$1"); T=$(readlink -f "${2:-/tmp/league/tables.json}"); W=$(mktemp -d); H=$(cd "$(dirname "$0")" && pwd); ORIGIN=$(cd "$H/../.." && git remote get-url origin)
git clone -q --depth 1 -b claude-picks "$ORIGIN" "$W/o"
node "$H/league_build.cjs" "$P" "$T" "$W/o/league.json" > "$W/new.json"
for i in 1 2 3 4; do rm -rf "$W/b"; git clone -q --depth 1 -b claude-picks "$ORIGIN" "$W/b"
node -e 'const fs=require("fs"),[n,f]=process.argv.slice(1);let o={v:1,L:{}};try{o=JSON.parse(fs.readFileSync(f,"utf8"));}catch(_){}Object.assign(o.L,JSON.parse(fs.readFileSync(n,"utf8")));o.at=new Date().toISOString();fs.writeFileSync(f,JSON.stringify(o,null,1)+"\n");console.log(Object.entries(o.L).map(([k,v])=>k+" "+v.at).join("\n"));' "$W/new.json" "$W/b/league.json"
( cd "$W/b"; git add league.json; git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -qm "리그 분석

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"; git push -q "$ORIGIN" HEAD:claude-picks ) && { echo published; exit 0; }; sleep $((i*2)); done
echo "올리지 못했습니다" >&2; exit 1
