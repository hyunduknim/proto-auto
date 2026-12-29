#!/bin/bash
# R1420: game_facts.sh slate.json — for every game of the slate: both teams' last 5 real scores, averages, streak, home/away, record against Betman's lines and head-to-head, from the official finished rounds.
set -euo pipefail
H=$(cd "$(dirname "$0")" && pwd); W=$(mktemp -d)
gh api -H "Accept: application/vnd.github.raw" "repos/hyunduknim/proto-auto/contents/teams.json?ref=odds-history" > "$W/teams.json"
node "$H/game_facts.cjs" "$W/teams.json" "$(readlink -f "$1")"
