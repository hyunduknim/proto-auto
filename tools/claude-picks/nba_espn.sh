#!/bin/bash
# usage: nba_espn.sh YYYYMMDD [outdir]   (YYYYMMDD = US date of the games, e.g. 20261223 for the KST 12/24 morning slate)
# R1291: one digest of every NBA game of that US date from ESPN's public API (records, home/road, PPG/OPP, L10, last 5 with
# scores and days of rest (1.0 = back-to-back), season series, injuries with return dates, ESPN BPI, DraftKings line, leaders)
# plus each conference's table. Two diag-snapshot runs in all, no web searches. Prints the digest to stdout.
set -euo pipefail
D="$1"; O="${2:-/tmp/nba_espn}"; mkdir -p "$O"; H="$(cd "$(dirname "$0")" && pwd)"
bash "$H/snap.sh" "slate" "site/v2/sports/basketball/nba/scoreboard?dates=$D" "$O" >/dev/null
IDS=$(zcat -f "$O/espn_0.json" | python3 -c 'import json,sys;print(" ".join(e["id"] for e in json.load(sys.stdin)["events"]))')
P=""; for i in $IDS; do P="${P}site/v2/sports/basketball/nba/summary?event=$i|"; done; P="${P%|}"
[ -z "$P" ] && { echo "no NBA games on $D"; exit 0; }
bash "$H/snap.sh" "slate" "$P" "$O" >/dev/null
N=$(echo "$IDS" | wc -w) python3 -I "$H/nba_espn_digest.py" "$O"
