#!/bin/bash
# R1389 usage: league_data.sh [outdir=/tmp/league]
# Every finished game of this season in NBA, NHL, EPL, 챔피언십, 라리가, 리그1, 분데스리가, 세리에A, 에레디비시 from ESPN's public scoreboard (through the read-only diag-snapshot workflow),
# then league_data.cjs works out table, last games, streaks → <outdir>/tables.json (league.sh needs it) and prints a digest to read before writing.
# recaps: league_data.sh recap "<outdir>" nba:<event id> eng.2:<event id> ...   prints the ESPN/AP game report of each (ids are in the digest)
set -euo pipefail
R=hyunduknim/proto-auto; H=$(cd "$(dirname "$0")" && pwd); WF="repos/$R/actions/workflows/diag-snapshot.yml"
ORIGIN=$(cd "$H/../.." && git remote get-url origin)
snap(){ # $1 = paths joined with |, $2 = folder. The diag branch is shared and overwritten by every run, so the query carries our own mark
  local q="no=1&lg=$RANDOM$RANDOM" t i; for t in 1 2 3; do
    gh api -X POST "$WF/dispatches" -f ref=main -f "inputs[query]=$q" -f "inputs[espn]=$1" >/dev/null
    for i in $(seq 1 30); do sleep 4; rm -rf "$2"; git clone -q --depth 1 -b diag "$ORIGIN" "$2" 2>/dev/null || continue; [ "$(cat "$2/query.txt" 2>/dev/null)" = "$q" ] && return 0; done; done
  echo "ESPN 자료를 못 받았습니다 (diag-snapshot)" >&2; return 1; }
if [ "${1:-}" = recap ]; then O="$2"; shift 2; P=""; for x in "$@"; do l=${x%%:*}; case $l in nba) s=basketball;; nhl) s=hockey;; *) s=soccer;; esac; P="$P|site/v2/sports/$s/$l/summary?event=${x#*:}"; done
  snap "${P#|}" "$O/recap"; node "$H/league_data.cjs" recap "$O/recap" "$#"; exit 0; fi
O="${1:-/tmp/league}"; mkdir -p "$O"; rm -f "$O"/g_*.json; Y=$(date -u +%Y); M=$((10#$(date -u +%m))); S=$Y; [ $M -lt 8 ] && S=$((Y-1))
EY=$(date -u -d '+10 days' +%Y); EM=$((10#$(date -u -d '+10 days' +%m)))  # near the end of a month the next games are in the next one
L=(); for z in "basketball/nba 10" "hockey/nhl 9" "soccer/eng.1 8" "soccer/eng.2 8" "soccer/esp.1 8" "soccer/fra.1 8" "soccer/ger.1 8" "soccer/ita.1 8" "soccer/ned.1 8"; do set -- $z; y=$S; m=$2; while [ $((y*12+m)) -le $((EY*12+EM)) ]; do L+=("$1 $(printf '%d%02d' $y $m)"); m=$((m+1)); [ $m -gt 12 ] && { m=1; y=$((y+1)); }; done; done
for ((i=0;i<${#L[@]};i+=20)); do P=""; for x in "${L[@]:i:20}"; do P="$P|site/v2/sports/${x% *}/scoreboard?dates=${x#* }&limit=300"; done; snap "${P#|}" "$O/snap"
  j=0; for x in "${L[@]:i:20}"; do l=${x% *}; cp "$O/snap/espn_$j.json" "$O/g_${l#*/}_${x#* }.json"; j=$((j+1)); done; done
node "$H/league_data.cjs" "$O"
