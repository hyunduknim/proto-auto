# 🤖 클로드추천 — daily analysis procedure

The owner (call him 형님, always 존댓말) asked for Claude's own daily analysis to be posted on the site
("이걸 갖다가 매일 사이트에 올려줘 조합대신에 이게 낫겟다 메뉴이름은 클로드추천"). This is independent of the site's
automatic marking. Hit rate comes first. The Worker (R662) reads `picks.json` from the `claude-picks` branch every
5 minutes, shows it on the 🤖 클로드추천 tab, and settles every pick automatically from the official score.

## 🔒 METHOD FROZEN 2027-01-01 → 2027-02-28 (owner 1/1 00:54 "오늘부터 진짜 분석 수정같은거 안건들이고 2월달까지 쭉 가보자 나도 틀리더라도 아무말 안하겠음")
- Until the end of February nobody changes how picks are made: no new bar, weight, ban, cap or order, in this file, perf.sh or 자동마킹.js, in any session or scheduled run. A losing day or week is not a reason. Weekly and mid-week checks report numbers and may note ideas; they do not apply them.
- Frozen as of 1/1 00:54: 자동마킹·조합·BEST over 55% (56%+), hockey over 60% (61%+), odds 1.31+, one pick per game, NBA 일반승 and hockey = Pinnacle 70 + Betfair 30, NBA 추천픽 57/56/57, everything else as written below.
- Still done as usual: each game's analysis, injuries and line-ups (a pick may change for that news), odds updates, grading, and repairs of real errors (wrong score, page broken, data missing). A repair restores the rule as written; it does not change it.
- Lifted once by him, hockey only (1/1 07:40 "하루만 더 해보자 하키 이번엔 진짜 피나클 70 벳페어30으로"): R1487. Betfair had never reached a 1/1 hockey pick (it was asked on the EU exchange, the feed has NHL on the UK/AU one). From the 1/2 picks 일반승 is mixed 7:3 and 핸디 follows it; 언오버 stays Pinnacle (Betfair has none). After the 1/2 games: tell him how it did when he asks, and he decides whether it stays.
- Only the owner's own new words lift this.

## R1462 이번 명단은 어느 팀에 유리한가 — `lu.adv` (owner 12/31 06:00 "경기 선발명단 나오면 시험중성적 팝업처럼 어떤팀이 유리하다 하고 팝업창 만들어줘")
Every sport, every line-up or absence check (`lu`) you write, first check and re-check. The site shows it in a popup with the game's final pick beside it, from the check until the start. perf.sh refuses a new `lu` without it.
`"lu": {"at": …, "ch": …, "txt": …, "adv": {"s": "h", "why": "첼시 주포 주앙 페드루가 벤치에서 시작해 첼시 공격이 약해졌습니다"}}`
- `s`: `h` = the home team gains from this line-up, `a` = the away team, `n` = neither.
- How to judge: which team comes closer to its own usual best tonight. Count who is out, who is back and who starts on the bench, and weigh the player: first scorer, main guard or center, first goalkeeper or goalie, main setter, foreign player. It is NOT who is the stronger team and NOT what the odds say. A long absence the team has played without for weeks weighs little.
- `n` is a full answer: both as expected, both hit about alike, or the key players are still undecided. Then `why` says that ("두 팀 모두 예상한 선발이 그대로 나왔습니다", "브라운 출전이 아직 안 정해져 어느 쪽이라고 말하기 이릅니다"). Never name a team just to fill the popup.
- Absences known since yesterday still count: "no new absences" is not a reason for `n`. A team without two starters against a full one gives the full one the edge.
- NBA: read BOTH the official report and ESPN's injury page (`site/v2/sports/basketball/nba/injuries` through snap.sh, or `nba_espn.sh`) at the time of the check, and name ESPN in `lu.txt` (perf.sh wants it). The official list can be hours old or miss a team that has not reported yet. On 12/31 07:33 it had no 휴스턴; ESPN had 듀란트 and 밴블리트 out since 06:19 (second night in a row), and the popup said 휴스턴 had only one doubtful player. Never write "only" or "no one else" about a team whose list you have not seen.
- `why`: one plain sentence, 10~90 characters, player names and what it changes, only from the source you just checked. No odds, chance, handicap or pick words in it.
- It is not the pick. A favoured team can stand beside the other team's 플핸: the popup explains that by itself. Never change `pk`/`lu.pk` to match `adv`, or `adv` to match the pick.
- Re-check: look again and write it anew. The popup comes back only when `s` changes.

## R1420 두 칸으로 쓰기 — 🏟 경기력 분석 (`pf`) 과 💰 배당 분석 (`od`) (owner 12/29 18:37 "경기력분석 배당분석 새롭게 제대로 디테일하게 다시 만들어주기")
Every sport, every NEW entry of a game from 12/30, and every entry you rewrite. This is about how the reasons are WRITTEN; how the pick is chosen is R1455 from 12/31 (before: R1384, R1366).
Wins over R1306 for the shape of `sum`, and over every task prompt that says how to write `sum`: do not write `sum` any more, perf.sh builds it from the two parts. All other fields stay as before (d, rows, how, edge, fit, pk, fc, ex, mx, lu).
**The two fields**
- `"pf": {"h": "…", "why": [["말머리","…"], … 3~5], "risk": "…"}` — why this pick, from the GAME only. `"od": {"h": "…", "why": [["말머리","…"], … 2~4]}` — what the ODDS say, only odds.
- `h` = the point in one line, 10~50 characters, readable alone ("브라이턴은 지키고 토트넘은 홈에서 안 내줍니다"). Not the pick's name again.
- each `why` line = 말머리 (1~7 characters, no two the same) + one or two plain sentences, 15~120 characters. One line, one reason. Most important first.
- `risk` = the one thing that could break this pick, said honestly. Leave it out only when there is none.
**Order of thinking (R1390: the game first, the chance last).** Read before you write:
1. `bash tools/claude-picks/game_facts.sh slate.json` (`snap.sh "slate&h=…" > slate.json`): both teams' last five real scores, averages, streak, home/away, record against Betman's lines and head-to-head, from Betman's official rounds. Free, no lookup. Use it over the site's own recent results for 국내 (that feed had wrong scores on 12/24). National cups abroad and hockey are not in it: use the slate and articles.
2. Who scores and who concedes, and why the last games went that way. Who is out and what that changed. Rest and travel. Where it is played. How these two met.
3. Then the expected score (`ex`), then the pick (R1455 from 12/31, R1384 before), then the odds.
**What to put in `pf`** (pick the 3~5 that decide THIS game; at least two lines with real numbers): 공격 · 수비 · 흐름 · 홈 · 원정 · 결장 · 복귀 · 체력 · 맞대결 · 외국인 · 골리 · 스타일.
Each line says what is so AND what it means for this pick: "포틀랜드는 최근 10경기 2승이고 경기당 104점에 그칩니다. 점수가 많이 나기 어렵습니다." A record alone is not a reason. When the numbers point against the pick, say it in `risk`, never hide it.
**What to put in `od`**: 가격 (what Betman pays for the pick against 피나클·벳페어: 잘 줍니다 / 비슷합니다 / 덜 줍니다) · 해외 (which side overseas favours, and what it means if the pick is the other side) · 움직임 (which way the odds went and since when) · 다른 선택 (why the other bets of the game were left).
국내 (KBL, WKBL, V-리그): no overseas talk; 가격 · 움직임 · 다른 선택 from Betman's own odds. Hockey: 피나클 only; before it is out, one line with the date, "이 글을 쓴 12월 29일 저녁에는 피나클 배당이 아직 나오기 전이었습니다." (the table fills in later, so never write only "아직"), and which line you would want.
**The card shows these by itself — do not retell them as a list**: the expected score against the line and what must happen to win it, the two-team table (rank, last five, goals or points, shots, home/away, rest), the last five scores, every option with Betman and 피나클 odds and how well it pays, the side overseas favours, the odds moves, the record against Betman's lines. Use a number only when it carries a reason.
- `how` = [일반승, 핸디, 언오버]: write "<option> — <까닭>"; the part after " — " is shown under that market as 고른 까닭 / 안 고른 까닭. `mx[].x` is shown under the option it belongs to. Both in plain words ("한 골 차 경기가 많아서"), no code words.
**Words**: 존댓말, easy words, no 패스·쉬어 가기, no 본전·제값·짜다·후한·마진·커버·백투백, no % and no 확률 (R1357). Handicaps as "보스턴 -9.5 마핸" / "토론토 +7.5 플핸" (R1400). Never invent a number: no data → leave the line out.
⚽ Handicap 1 in soccer has three results: "버밍엄 -1 마핸" needs a win by two, a one-goal win is 핸디 무승부 and LOSES both sides. "카디프 +1 플핸" wins only when Cardiff draws or wins. (12/29: two texts said the one-goal win also hits.)
**Line-up change that changes the pick** (`lu.ch` true, R1307): rewrite `pf` and `od` for the new pick too, then the card shows the new text. If there is no time, `lu.why` alone is enough: the card then says why it changed and folds the old text.
perf.sh checks all of this and says what to fix. Older entries without the two fields still show.
Example (토트넘 vs 브라이턴, 언더 2.5):
`"pf":{"h":"홈에서 안 내주는 팀과 원정에서 안 내주는 팀","why":[["홈","토트넘은 홈 최근 5경기에서 2골만 내줬습니다. 지지 않은 경기도 5번 모두입니다."],["수비","브라이턴은 원정 최근 5경기에서 3골만 내줬습니다. 쉽게 무너지지 않습니다."],["흐름","토트넘의 최근 10경기 가운데 9경기가 언더였습니다."]],"risk":"브라이턴은 최근 두 경기에서 8골을 넣었습니다. 이른 골이 나오면 경기가 열릴 수 있습니다."},`
`"od":{"h":"해외와 비슷하게 주는 언더","why":[["가격","베트맨 언더 배당이 피나클과 큰 차이가 없습니다."],["다른 선택","승패는 양 팀이 팽팽해서 골 수를 골랐습니다."]]}`

## R1441 짧게 쓰기 (owner 12/30 03:31 "잘만들긴 했는데 글이 너무길어 / 코너 경고는 팀비교에다가 넣고 / 결장 변수 날씨 이것만 따로 만들어줘")
Wins over R1420 for length. The card now has a small 🚨 경기변수 box with only 결장 (your 🚑 row), 변수 (`pf.risk`) and 날씨 (by itself); 코너킥 and 경고 are rows of the two-team table.
- `pf.why`: 3 or 4 lines, each ONE short sentence of about 45 characters with its number. The screen shows the first three and only their first sentence, so put the deciding fact first. No 결장 line (the box has it) and no 그림 line (the 예상 점수 has it) unless perf.sh needs a third.
- `pf.risk`: one or two short sentences; it is the 변수 line of the box. `od.why`: 2 or 3 lines, one sentence each where it can be said in one.
- 🚑 결장: names only, the few who matter ("번리 하타테·오바페미 등 4명 결장 · 링컨 맥그랜들스 결장").

## R1440 경기변수 · 코너킥 · 경고 (owner 12/30 02:36 "경기력분석에 경기변수,축구같은경우 경고 코너킥까지 만들어줘")
Nothing to write: the site counts these by itself (first goal, last 15 minutes, corners, cards, sendings-off, weather, overtime, close games); the box and the two-team table use them (R1441). No new field, and an entry is never refused for it.
Your 🚑 결장·선발 row stands first in the 경기변수 box, so keep it short. Do not write corner or card numbers in `pf`; they are on the card already. They do not choose a pick.

## R1389 📰 리그 분석 — NBA, NHL, EPL, 챔피언십, 라리가, 리그1 articles, renewed EVERY DAY at 15:09 KST (owner 12/29 06:05 "NBA면 보스턴이압승하는 이유와 리그분석 EPL 아스널 최근 부진한이유", 06:07 "NBA NHL EPL 챔피언쉽 이정도만", 18:37 "리그분석은 매일 업데이트 해주기 이것도 색깔입혀서 고퀄리티로 만들어주기", 1/1 04:52 "리그분석에 라리가 리그분석 만들어줘", R1486)
These six leagues, all of them every day (file keys nba, nhl, epl, ch, laliga, ligue1). It is reading material: it never changes a pick or a 자동마킹 rule. No site deploy is needed, only step 5.
1. `bash tools/claude-picks/league_data.sh > /tmp/league.txt` (about 30 seconds; needs `gh`). It reads every finished game of the season, writes /tmp/league/tables.json and prints per league the table, last 10 (soccer 6) games,
   goals or points for and against, streak, home and away, last five games with ids, the league's numbers and the next game. A "⚠ 계산 … / ESPN …" line means a record does not add up: find out why first.
2. Points taken away are in CUT in league_data.cjs (2026-27: 사우샘프턴 -4, 마르세유 -1 by the DNCG 12/17). ESPN's win-draw-loss check does NOT show them. Look each time for new ones in the four soccer leagues
   (Wikipedia's page of the season can be months old: for 리그1 search "retrait de point DNCG" too). 라리가 puts level teams in order by their games against each other once both are played (h2h), 리그1 by goal difference; 리그1 1~3 go straight to the 챔피언스리그, 4 plays its 예선, 16 plays off, 17~18 go down.
   Then decide per league (keep it light):
   - Games finished since the last article: renew it. `nw` = 2~4 lines on what happened since then (a result that changes a run or a place, a new injury or return). Swap a team in up/dn only when its run ended or a better case turned up; correct every number and run in the other texts that moved.
   - No finished game, but news for the next games (injuries, a new coach): new `nw` that opens with "새로 끝난 경기는 없고, …" plus the tips that changed.
   - Neither: `"epl":"keep"`. The words stay, the table, next games and check time are renewed and the screen says so. The same words may stay 7 days at most.
3. Pick 3 teams doing well and 3 doing badly per league by the last games, not by the table (a leader that stopped winning counts as 부진). Change teams when the news changed; never copy a sentence that is no longer true.
   Reasons: `league_data.sh recap /tmp/league nba:<id> nhl:<id> eng.1:<id> eng.2:<id> esp.1:<id> fra.1:<id>` (up to 20) prints the ESPN/AP report of their last games. Many 챔피언십 games have none, 라리가 and 리그1 only the biggest: search the team by name (club site, Sky, Yahoo; 라리가 futbolfantasy.com previews, infobae; 리그1 foot-sur7, sportsmole, the local club sites).
   Read the article itself. Write a reason only when a source says it or the numbers show it. Dates in Korean time. Check who is still injured on the day.
4. Write articles.json as the head of league.sh shows (h, nw, flow, up, dn, tip, src). 존댓말, easy words, short, no 패스·쉬어가기, team names as in the table. Do not type records or streaks beside the team: they are filled in.
   tip = things to watch when picking (home and away gap, share of draws or overtime, tired teams, an absence to check). A league with no game for 5 days needs `"brk":"올스타 휴식기 · 2월 13일부터 18일까지 경기가 없습니다"`; write what happened before the break and when it starts again.
5. `bash tools/claude-picks/league.sh articles.json` checks and publishes to league.json on claude-picks; the screen shows it within about 5 minutes. A file with only some leagues replaces only those.
The screen draws the form squares, bars, table colours, next games and results from tables.json by itself, and warns when nothing was checked for 2 days. Nobody needs a message about a normal renewal; report only when it could not be renewed. When a season ends, leave that league out of the file and give it a `brk` line once.

## R1293·R1312 국내농구(KBL·WKBL) — 12/25부터 다시 전부 분석 (the December pass is over)
Owner 12/23 21:51 passed KBL/WKBL for December; 12/25 00:36 and 18:01 opened 12/25 and 12/26; 12/25 18:12 "31일까지 계속나오게 해줘 오늘 성적 이만치 좋으면 계속 가야지" opened
12/27~12/31, and January is open anyway. So every KBL and WKBL game is treated like any other game: 경기력 분석 (R1265, R1303 🚨 변수, R1298), one pick per game (R1308),
short checked text (R1306), `lu` pre-game checks and re-checks. Do NOT skip or remove them.
- Until 2026-12-31 the domestic runs (12:35 at weekends, 17:35 on weekdays) also include KBL and WKBL in their post, with exactly each entry's `pk` (this wins over "KBL/WKBL are
picked only by the separate run", which is switched off). Weekend games at 14:00 go in as well.
- `lu` at weekends: the 13:12 run checks the 14:00 games; the 14:47 run checks the 16:00 and 16:30 domestic games (V-리그, KBL, WKBL) up to 110 minutes before the start even
when they have NO `lu` yet. Weekdays: the 17:12 run checks the 19:00 games and the 18:12 run re-checks them.

## R1360 lessons of the 낙첨 복기 (134 misses of ⭐ picks, 12/11~12/27; owner 12/27 21:20 asked for the review)
From round 260154, every sport on Betman. The site shows the review in 경기분석 → ❌ 낙첨 복기; new misses are added by themselves.
1. `"ex":[홈,원정]` = your honest expected score (soccer decimals like [1.6,0.9], 배구 sets), written BEFORE the pick. The pick must win at that score. 8 misses contradicted their own expected score (2:0 expected with a -2 핸디 패). perf.sh checks it.
2. Line-up checks (`lu.pk`): never turn the pick to the other team. 9 such changes hit 2, the first pick would have hit 7. Changes to 언더/오버 hit 8 of 9. So: keep the pick, or go to 언더/오버 at Betman's line. A changed pick needs an `ex` that fits (update it).
3. One-goal margins: 핸디 -1 패 / +1 승 is lost when the team loses by exactly one goal. When you expect 1:0 or 2:1 against it, take a total or another line. Same for 3:2 sets in 배구 (-1.5).
4. Soccer 일반승 with an expected 1:0 or 2:1 loses often to a draw (13 misses).
5. A key absence does not mean 언더: NBA 언더 picks made because a scorer was out missed with 227~256 points. Look at pace and what both teams conceded lately.
6. A risk you wrote yourself (home record, run of draws, bad last five) that speaks against the pick is a reason to change the pick, not a footnote (24 misses).

(From 12/31 the choice is R1455. Of this section only how to fill `mx`, `p`, `od` and `g` still holds.)
## R1366 배당 6 : 경기력 4 — how the pick of a game is chosen (owner 12/28 03:07 "배당분석과 경기력분석 몇 대 몇으로 하는게 좋을까?" → 03:13 "4시부터 진행")
From 12/28 04:00 KST, every Betman game (all sports; not the NHL-only `000000|` entries). This replaces the "analysis first, odds second" order of R1357 and R1348; their checks, R1345, R1353, R1354, R1360 and the 1.31 rule all stay.
1. List the options Betman sells for the game at 1.31+: 일반승, 핸디 both sides, 언더, 오버 (soccer: each handicap line). At least 3 when that many exist.
2. For each option write in `mx`: `{"f":"HANDICAP","ln":2.5,"l":"승","p":0.535,"od":1.75,"g":6}`
   - `p` = the slate's market chance of that option (Pinnacle first, Betfair next). None there (KBL, WKBL, V-리그, small leagues): Betman's own odds without the margin, p = (1/od) ÷ (sum of 1/od of that market). Never your own chance.
   - `od` = Betman's odds now.
   - `g` = 경기력 점수 0–10 from your analysis only: 5 = nothing speaks for it, 7 = two checked facts for it, 9 = everything (form, absences, rest, match-up, expected score). A 흐름 or 결장 warning caps it at 4. Score it BEFORE looking at the total.
3. perf.sh works out the rest: 배당 점수 = half how likely (35%→0, 70%→10), half how well Betman pays (p×od .80→0, 1.00→10); total = 배당 ×0.6 + 경기력 ×0.4. The pick must be the option with the best total. If it refuses, take the option it names or correct a wrong number; never bend `g` to keep a favourite.
4. An option that another rule forbids (R1354 일반승, R1360 expected score, a line-up check may not turn to the other team) keeps its line with `"x":"왜 안 되는지"` and is left out.
5. Odds not out yet: `"mx":"배당 전"`; the next run fills it in when the odds are there.
6. A line-up check (`lu`) of a game whose entry has no `mx` yet adds it once, and changes the pick when another allowed option comes out best.
   This section wins over a scheduled task's own wording about picks ("prefer 일반승", "언오버 only with two reasons", "keep every other field exactly as it is", "the analysis decides"): such a run may add `mx` and the ⚖️ row, and sets `lu.ch` = true with `fit`, `pk` and `why` when the 6:4 total picks another option. `sum` of an entry already written stays as it is; the change is told in `lu.txt`/`lu.why`. A game that starts in under 10 minutes is left alone.
   The text of a NEW entry (`sum`, `fit`) tells the same story as the total: what the odds favour, what the analysis favours, and why the two together give this pick (owner 03:14 "그럼 분석글도 바뀌나?"). Same length and plain words as R1306, no scores and no chance figures.
   One conclusion per game (owner 12/28 04:10 "최종픽 과 배당전문가 결론이 틀린게 쫌 있네"): the "배당 전문가 시각:" paragraph ends on the SAME pick as `pk`. When the odds alone lean elsewhere, say in one sentence why the analysis turned it, without naming a second pick. Never write "쉬는 게 낫습니다" or "그래도 고르면"; perf.sh refuses it.
7. Add a row in plain words, no figures: ["⚖️ 배당 6 · 경기력 4","배당은 뉴욕 쪽, 경기력은 언더 쪽 → 둘을 합쳐 언더"].

## R1390 — the game first, the chance last (owner 12/29 07:13 "확률은 너무 믿는것같네" · "확률이 무조건 적중이 아닌데 너무 거기에 기대는것 같다")
For every sport, in every analysis, line-up check and post from now on:
1. Work in this order: who is out or back → how each team really won or lost its last 3–5 games → how these two teams play against each other → the expected score → the price → only then the chance.
2. `sum`, `fit`, `how`, `why` and the ⚖️ row give reasons from the game and the price. Never write that a pick was made because its chance is high, and do not put a % in these texts. `p` and `mx` stay filled in honestly (they are needed to see whether Betman pays well).
3. A gap of a few points between two options (53% and 55%) decides nothing: the game reasons do, then the price.
4. Before writing, read the last 3 graded misses of the same league (pub r1116.list, `n` with st "miss") and their analysis, ask what was misread (a losing run passed over, an absence, pace, an old head-to-head), and do not repeat it. Put a lesson in the text only when it matters for this game.
From 12/31 R1455 makes the final choice; express the game reading through `g` and `x`, never by bending `p`.

## R1455 the pick is the option most likely to come in (owner 12/30 14:46 "그걸 내가 정하는게 아니고 안틀릴방법을 듀엣이 보고 찾아봐", 14:50 "뭘자꾸 막아? 방패도 아니고?", 14:55 "바꾸기")
Games from 12/31, every Betman sport, first analysis and line-up checks. Wins over points 2 and 3 of R1384, the 6:4 total of R1366 and every task's own wording about choosing. Hockey (`000000|`) is unchanged.
1. Nothing is banned (R1451 stays). Fill `mx` with EVERY option at 1.31+: 일반승, each 핸디 line, 언더, 오버. `p` as in R1366 (Pinnacle at Betman's line, else Betman without the margin), never bent.
2. The pick is the option with the highest `p`. Options within .02 of it count as equal: the analysis score `g` decides between them. When a day leans to one kind, R1461 below settles near ties.
3. `x` only when the expected score or a line-up fact rules the option out, with the reason in words. `g` under 5 alone no longer removes an option; put the worry in `pf.risk`.
   Never `x` for "기준 미달", "규칙", "원정팀 일반승", a low `g` or poor odds; perf.sh refuses it. In a line-up check the other team keeps its `x` (R1360 point 2: go to 언더/오버).
   `ex` starts from the overseas lines (Betman's where there are none): the margin the 핸디 line shows and the total of the 언오버 line, leaning to the side with the higher `p`. Then move it only by facts: who is out or back, tired legs, the last games. So it seldom speaks against the most likely option; when a fact really turns it, `x` that option and say which fact.
4. The texts still give game reasons, no % (R1390, R1357). Row: ["⚖️ 이렇게 골랐습니다","네 가지 중 가장 맞기 쉬운 쪽 → …"].
Why: Betman's own rounds since May 2023 (25,287 games, 5 sports): most likely option 58.8% at 1.53, best-paid option of the 50%+ ones 53.5% at 1.66, money back .895 and .883. Kept-aside games 10~12월 2026 (2,276): 58.0% and 52.8%, money back .88 and .87. Form, rest, head-to-head and Elo added nothing on the kept-aside games. It misses less often; it does not beat Betman's cut. Undo: R1455.on=false in perf.sh.

## R1461 not all of one kind — mix where two options are nearly equal (owner 12/31 03:26 "새벽축구는 왜 죄다 플핸이야? 다른 픽은 없나? 어제는 언더만 다 내고 오늘은 플핸만 다 내고 … 너무 극단적인것 같은데?")
Every NEW pick of soccer and NBA written from now on. R1455 still ranks the options; this only settles near ties. Picks already published stay as they are, and a line-up check never changes a pick for this.
1. Write all games of a day of one sport first, each with its R1455 pick, and publish them together when you can.
2. When one kind (일반승, 마핸, 플핸, 언더, 오버) is more than 40% of the day's soccer picks, or half of the NBA picks (rounded up, from 4 games), perf.sh names the games to move: the ones where another kind is within .03 of the top `p`, has `g` 4+, no `x`, and wins at your expected score.
3. For such a game take the pick it names, write `pf`, `od`, `how`, `fit` for THAT pick, and add `"mv":"아스널 승과 풀럼 +2 플핸이 거의 같아서, 플핸이 많은 날이라 아스널 승으로"`. The ⚖️ row says the same in plain words.
4. No option that close → the pick stays, also when the day leans to one kind. No bans, no dropped game, never bend `p`, `g` or `ex` to get around it or to reach it.
Why: past rounds, nights of 4+ games in one league: soccer 59.82% → 59.86%, nights with over 60% of one kind 15% → 4%; NBA 55.46% → 55.24%. Kept-aside Oct~Dec 2026: soccer 58.82% → 58.66%, NBA 54.44% → 53.76%, inside the noise. Undo: R1461.on=false in perf.sh.

## R1451 no limits on kinds of picks — only 55% or less is left unmarked (owner 12/30 07:07 "자동마킹 55이하만 제한 나머진 무제한")
Games from 12/30, every sport, first analysis and line-up checks. Wins over R1345, R1346, R1354, point 2 of R1384 (its 일반승 bans), every older cap or bar in this file and every task's own wording.
1. Any kind may be the pick: 일반승 (soccer away team and NBA home team too), 핸디, 언더, 오버. No daily counts, no "never", no chance bars per kind. The only bar is the site's own: a pick of 55% or less gets no 🎯 mark (R1401) and stays the analysis pick.
2. Games of 12/30 only: the choice is R1384, of the options with `g` 5+ and a 50%+ chance the highest p × od. FROM 12/31 THE CHOICE IS R1455 ABOVE. A 흐름 or 결장 ⚠ lowers `g`; it forbids nothing by itself. No `x` with a reason like "원정팀 일반승은 안 고름" or "기준 미달": `x` only when the expected score or a line-up fact rules the option out.
3. Do not lean to 언더 (owner 07:00 "너무 언더위주로 보는것같다 … 물론 빼라는건 아니고", 06:42 "언더만 다 골랐는지"). There is no count, so the inputs must be fair: `g` of 언더 and of 오버 both start at 5; few or many goals/points in the last 5–10 games move them by 1 at most, at soccer 2.5 not at all (741 games: no help there). What moves them: scorers, centre backs, goalkeeper or stars out or back, tired legs, how the two sides play, the overseas line and which way it moved. Finished games since 11/5: soccer 언더 594 : 오버 508, NBA 194 : 178; our marks were 언더 206 : 오버 55 with the same 60% hit rate, so the lean was ours. When most picks of a day come out 언더, go through their `g` again before publishing.
4. Honest `p`, never raised to get over 55%. Every game keeps a pick. The 🛡 픽 점검 row stays; "🔍 일반승 검토" and `alt` are no longer required.

## R1384 — ONLY games of 12/30 from 08:00 KST; from 12/31 the choice is R1455 — old title: from games starting 12/30 08:00 KST — the analysis filters, the price decides (owner 12/29 01:18 "수요일 회차 바뀌면 바꾸는걸로")
Wins over R1366, R1378 and every task's own wording for games that start on or after 2026-12-30 08:00 KST, whenever the entry is written, and in every line-up check of them. Earlier games keep R1366/R1378. NHL (`000000|`) unchanged. No changes for a month after this, errors only.
Why: 544 marked picks — chance × Betman odds under .90 paid back .82, .90~.95 .91, .95+ .99; per-game analysis picks under .95 paid .79~.89, .95+ about 1.00. Weak in both halves: soccer away 일반승 17/42, NBA home 일반승.
1. Fill `mx` as in R1366 (all options at 1.31+, `p` = Pinnacle at Betman's line, `od`, `g`). Entries of 2026-12-30 also carry `"t":"HH:MM"` (start time, KST).
2. The analysis takes options OUT: `g` under 5 (흐름 ⚠, 결장 ⚠, 3+ losing run, expected score against it), NBA home 일반승, soccer away 일반승, any `x`.
3. Of what is left with a 50%+ chance, the pick is the highest p × od. Two within .01: take the one the analysis likes more. Nothing left at 50% → the best of the rest; every game keeps a pick.
4. No overseas price (KBL, WKBL, V-리그, small leagues): choose by 6:4 (R1366) with the R1380 rules.
5. The expected score must still back the pick (R1360): an option it does not back gets `x` or `g` under 5. Never bend `p`, `g` or the score. R1345's "언오버 52%+ → take it" is off for these games; write `alt` as asked by perf.sh.
6. Row instead of ⚖️ 배당 6 · 경기력 4: ["⚖️ 이렇게 골랐습니다","토론토 승은 결장 때문에 뺌 → 남은 것 중 뉴올리언스 +5.5 배당이 제일 후함"]. `sum` tells the same story in plain words.

## R1378 🏀 NBA on 12/29 only — 피나클 5 : 베트맨 1 : 경기력 4 (owner 12/28 11:56 "내일은 NBA 피나클 6 해봐 하키처럼" → 11:57 "아니다 피나클 5 베트맨 1 이게 나을듯")
For NBA games with d = 2026-12-29 (first analysis and every line-up check): total = Pinnacle chance (35%→0, 70%→10) ×0.5 + how well Betman pays (p×od .80→0, 1.00→10) ×0.1 + 경기력 ×0.4. `p` = Pinnacle's chance at BETMAN's line (Betfair only when Pinnacle has none). `od` = Betman's odds now; the 1.31 minimum and the safety floors stay. perf.sh does the sum. In `sum` and the ⚖️ row the 해외 배당 leads; Betman's price is only a side remark. Games from 12/30 go back to R1366 unless the owner says otherwise.

## R1367 🏒 NHL — write the expected score, goalies first (owner 12/28 03:20 "요즘 하키도 한두개씩 틀리던데 쫌 잘해봐")
The site's hockey picks are now ranked 배당 6 (Pinnacle) : 경기력 4, and the 4 is read from your entry. Every NEW `000000|` entry (perf.sh checks games from 12/29) carries `"ex":[홈 골, 원정 골]` with one decimal, e.g. [2.7,3.3]:
1. Start: 홈 = (home goals for × away goals against) ÷ 3.18 + 0.1, 원정 = (away goals for × home goals against) ÷ 3.18 − 0.1 (per-game season averages).
2. Goalie: name the expected starter with his 막는 비율. A back-up clearly under .895 → the opponent +0.2~0.4; a number one at .915+ → the opponent −0.2~0.3. Second game in two days: that team −0.1, its opponent +0.2.
3. A top scorer (0.9+ points a game) out → his team −0.2~0.3.
4. Never bend it toward the odds, and do not round to whole goals. The score told in `sum` must fit it.
5. Hockey counts 60 minutes only (owner 12/28 11:47~11:48 "정규시간으로 하지 연장가면 낙첨임" · "하키 축구는 연장 미포함"): about 23% of games are level after 60 minutes. Think of 언오버 without the overtime goal, never recommend a 일반승, and say "정규시간 기준" in `sum` when a level game is likely. Soccer is 90 minutes too.
Keep the 🥅 득실 row in the form "<홈> 경기당 2.50득점 3.83실점 · <원정> 2.77득점 3.15실점" (the site falls back to it). Odds in the 💹 row: Pinnacle/Betfair only (R1359) or "배당이 아직 안 나왔습니다" — no DraftKings.

## R1357 no chance numbers in the text — analysis and odds decide (owner 12/27 20:36 "너무 적중확률 위주는 인제 안가는걸로 철저히 분석력 과 배당위주로 간다")
From round 260154 (12/28 08:00), every sport. Wins over "글에 픽 확률" and "N번 맞아야" in R1306 and in every task prompt.
- From 12/31 the pick is chosen by R1455. (Games before that: R1366, 배당 6 : 경기력 4, never from the highest chance number alone.) The bars in R1345·R1346·R1354 stay as a safety floor only.
- `rows`, `sum`, `how`, `fit`: no "확률 57%", no "100번 중", no "해외 57%". Say it in words: why this side, the expected score, and the odds as "배당이 알맞습니다 / 조금 짭니다 / 잘 줍니다". 🛡 row: "배당 ⚠ 조금 짬" instead of figures. The site hides sentences that still carry them.
- Odds to read (owner 12/27 20:41 "배당은 해외 피나클 국내 젠토토 베트맨"): overseas = Pinnacle and Betfair together (his 20:44 "벳페어 피나클 둘 다 가야지 그럼"; see R1358 below), domestic = Betman's proto price and its move. No other bookmaker averages as a basis when one of the two has the game. Where both are missing (KBL, WKBL, V-리그, small leagues) use Betman's price and the analysis, and say "피나클 배당 없음". 젠토토 shows the same Betman proto prices, so Betman's own numbers are read directly; never open or scrape 젠토토 pages (site terms).
- R1359 (his 20:44 "나머지 해외배당은 다 삭제"): every other bookmaker and every "해외 평균" is gone from the site and the slate. Never quote or search for another bookmaker's odds.
- R1358 both overseas prices: slate `ovs` = 일반승 odds of Pinnacle `pn` and Betfair `bf` as [홈,무,원정], chances without the margin `pp`/`bp`, `gap` in %p. Read both for every game that has them. Same side and gap under 3 → "해외 두 곳 의견 같음". Gap 3+ → look for the reason (late injury, line-up news) with one search, mark 배당 ⚠ in the 🛡 row and do not take that 일반승 unless the reason backs it. Only one of them has the game → use that one and name it. Betfair has 일반승 only; for 핸디·언오버 use Pinnacle, with the two 일반승 prices as a check on which team is stronger. The 💹 배당 row names both when both exist.
- `pk.p` is still filled in honestly; it is kept inside for the records and never shown. `alt` keeps its figure (not shown).
- The ⭐ 추천 list takes only picks with "흐름 ✓" and "결장 ✓" in the 🛡 row, so write those marks exactly and honestly. (자동 조합 did too until 12/30; from games of 12/31 it pairs the final picks by the chance that both come in, R1458, and never waits for the ✓.)

## R1354 일반승 second look (owner 12/27 09:59 and 17:22 "일반승 자동마킹은 한번 더 검토해보고 가보는걸로 내가 일반승 갔다가 낙첨 겁나 많이 당해서 신중하게 본뒤에 만들어봐")
From round 260154 (12/28 08:00), every sport but NHL, every new `pk` and changed `lu.pk`. The site's 🎯 mark is this pick (R1351), so a careless 일반승 here becomes the mark. Wins over every rule that prefers a 일반승.
Record 12/11~12/27: ⭐ 일반승 66/111 (59%); 축구 원정팀 5/13, chance under 55% 14/31. 자동마킹 since 11/04: 일반승 200/338; 축구 원정 17/42, NBA 홈 39/74, 1.45~1.59배 70/138 (needs 66%).
1. Never a 일반승 when: 흐름 or 결장 has a ⚠ in 🛡 픽 점검; a soccer away team; honest chance under 55%. Take the same game's 핸디 or 언더/오버. Never raise `p` or hide a ⚠ to keep a 일반승.
2. If it passes, look a second time as if you wanted to beat the pick: how does this team fail to win (draw, close game, tired legs, opponent's star back, bench collapse)? Would its 핸디, the other team's 플핸 or a total survive that case? If one of them stands better, take it. Be extra strict with NBA home teams and odds of 1.45~1.59.
3. A 일반승 that stays needs the row ["🔍 일반승 검토","못 이기는 경우: … · 핸디·언더/오버와 비교: …"], short plain words. perf.sh refuses it without the row.
4. Line-up checks: when the backed team loses a starter or its status is unknown, a 일반승 is looked at again and changed with `lu.ch`/`lu.pk`. Every game keeps a pick.

## R1353 국내경기 (KBL · WKBL · V-리그 남·여) — Claude's own searched analysis, no overseas average (owner 12/27 16:26 "저걸 빼고 클로드 자체분석해서 검색해서 찾아보는게 수월할듯")
From games of 2026-12-28, every task. The slate no longer carries "HL평균" chances for these leagues; never look for or quote overseas odds for them. Wins over the 2-lookup limit (R1306) for domestic games only.
Why: ⭐ picks 12/12~12/27 with the average: 농구 18/32, 배구 12/19, and many entries said "외국인 확인 안 됨" with only two sources.
1. Search 4~6 times per game (Korean newspapers, 점프볼, 바스켓코리아, 루키, 뉴시스, 스포츠경향, 연합뉴스 …; never KBL/KOVO/WKBL official sites or Naver/Daum relay): ① each team by name, last 3 games: score, who scored, who sat out; ② each team's 외국인·아시아쿼터: playing, hurt, replaced, debut (R1265); ③ today's preview or injury article; ④ this season's meetings of the two teams with scores.
2. Before looking at Betman's odds write your own expected score (농구: margin and total; 배구: set score) from: strength (standing, season scoring margin), last 5, home/away, rest days and back-to-backs, who is out, how the two teams' meetings went and why. Count a player out by the points or minutes the team loses.
3. Then turn it into chances for Betman's lines and choose with the 🛡 픽 점검 (R1348). The pick must follow from the expected score: a side the expected score does not back is never picked for its price.
4. `rows` include 📈 최근 흐름, 🤝 상대 전적, 🚑 결장·선발, 🧩 외국인 선수 (names; never "확인 안 됨"); `fc` lists 4+ sources with dates. Nothing found after real searching → say exactly what was searched, never invent it. perf.sh checks new entries.
5. V-리그 posts of the domestic runs use the entry's `pk`. Betman's own price stays allowed for the 1.31 rule and the 배당 warning.
5b. R1380 (owner 12/29 00:41 "국내경기는 인제 클로드가 여러군데 검색해서 알아서 분석해야되 인제"; the paid Highlightly feed ends about 1/2, so its team numbers in aps_kr.json "ctx" may be missing or old — never wait for them, search instead). From games of 12/29:
   - 5+ different sources per game, at least three different outlets. A fact the pick rests on (a star out or back, a streak, a head-to-head score) is seen in two of them, or the text says it is from one.
   - The last 3 games weigh more than the season table or old meetings: write the scores and margins. 12/28 lesson: DB was picked for two wins over KT in October and November although it had lost 3 in a row (one by 17); it lost 75:104. A team on a 3+ losing run gets 흐름 ⚠ when picked for 일반승·핸디 (경기력 점수 at most 4), whatever its last-5 count says. When the losing run is the opponent's, write "연패는 상대" in 🛡 픽 점검. perf.sh checks this.
   - 언더/오버: work it out from both teams' real totals in their last 5 games, not from "두 팀 다 점수가 낮다". 12/28 lesson: 하나은행 언더 with a guess of 131 ended 142.
   - Meetings over a month old, or with other foreign players, count little; say who was missing then.
6. Record: keep domestic picks from 12/28 apart ("자체분석") and report them on 12/31, when the owner decides about January.

## R1348 🛡 픽 점검 — the analysis decides, not the chance number (owner 12/27 09:34 "너무 적중확률 위주로 나가는 픽은 인제그만하자 … 경기력 배당 이런것도 보고 분석을 좀 더 신경써서", 09:36 "자동마킹도 바꾸기", 09:37 "낙첨이 없게 해달라는게 아니라 안생기게 해달란말임")
From 2026-12-27 10:30 KST, every sport, every NEW `pk` and every changed `lu.pk`. Apply it after the R1345·R1346 order; where they disagree this wins. Example that started it: 12/27 애틀랜타 승 1.36 at 68~69% while the rows said 샬럿 최근 10경기 6승4패 2연승 vs 애틀랜타 5승5패 and the price needed 74% — 샬럿 won.
Record (counted after the results were known, small sample): ⭐ picks 12/22~12/27 37/66 (56%); their 일반승 under 1.45배 4/8 while saying 64% (the price needs about 72%); picks where the picked team's last 10 was worse than the opponent's 3/8 (only 15 picks had both records in the rows). 자동마킹 since 12/11: 일반승 under 1.45배 116/180 (64%, the price needs 73%).
1. Check three warnings for the side you lean to:
   - 흐름: its last 10 (or last 5) is worse than the opponent's, or it lost its last 2+ while the opponent won its last 2+.
   - 결장: a starter or top scorer of that side is out, doubtful or not confirmed (R1346 `lu.unc`).
   - 배당: your honest chance is under what the odds need to break even (100 ÷ odds; 1.73배 needs 58%). Mark it ⚠ for ANY shortfall, and always for a 일반승 under 1.45배. Betman takes about 13%, so most picks will show ⚠ — say so honestly.
2. If any warning hits, compare the same game's other picks — that team's 핸디, the other team's 플핸, 언더/오버 at Betman's line (all over 1.31) — and take the one with no warning, or the fewest. When every pick of the game is short on 배당, take the one with no 흐름/결장 warning whose chance is closest to what its odds need, and write that in the row ("배당 ⚠ 58% 필요, 54% · 다른 픽도 모두 모자라 그중 가장 가까운 픽"). Never pick a team the analysis warns about only because its chance number is higher. Keep every game: no 패스, no 쉬어가기, and `p` stays your honest chance.
3. Write the row ["🛡 픽 점검","흐름 ✓ · 결장 ✓ · 배당 ⚠ 1.36배는 74% 필요 → 샬럿 +5.5로 바꿈"] (✓ fine, ⚠ warning, short plain words), and make `fit` and the last paragraph of `sum` say why this pick in plain words, recent form and price included. perf.sh refuses a new or changed pick from 12/27 without the row.
4. The site's 🎯 자동마킹 now follows this side: a 일반승 or 핸디 mark that backs the other team from `pk` (or a changed `lu.pk`) is not made, and the game takes its next best pick (R1348 in 자동마킹.js, games from 12/27 10:30 KST). So a side pick must be the side you really back; when you only like a total, pick the 언더/오버.
5. Counting: picks with the 🛡 row are the new method, from 2026-12-27 10:30 KST; keep them apart when reporting hit rates.

## R1345 · R1346 picks that keep missing — 언오버 first (owner 12/27 08:02 "진행", 09:11 "그냥 너가 알아서 제대로 고쳐 낙첨 좀 그만 나오게 하고")
This wins over "prefer the favoured side's 일반승" and "soccer prefers draw-proof lines" (R1161) in every task prompt, for new `pk` and for `lu.pk`.
⭐ 경기력 picks 12/16~12/27 (settled): 축구 언오버 19/31 (61%), 축구 핸디 16/36 (44% while saying 59%; +1 on the weaker side 9/23), 축구 홈 일반승 23/41 (56%), 축구 원정 일반승 4/12;
NBA 언오버 12/18, NBA 핸디 16/30, NBA 홈 일반승 7/14, NBA 원정 일반승 7/10. Soccer picks under 55% hit 14/36.
- Order of choice (NOT from 12/31, see R1455). 축구: 언더/오버 at 55%+ → 홈 일반승 at 60%+ → 핸디 at 62%+ (the chance at Betman's 3-way line, a one-goal loss counted right) → else the best left. NBA: 원정 일반승 as before; otherwise 언더/오버 at 52%+ → 핸디 at 57%+ → else the best left.
- Weak kinds (축구 원정 일반승, 축구 홈 일반승 under 60%, 축구 핸디 under 62%, NBA 홈 일반승, NBA 핸디 under 57%) need `"alt"`: one line with the 언오버 chance and why it was not taken. perf.sh refuses them without it. NBA home 일반승: write `p` 6%p lower than the price says.
- 언더 and 오버 both count: choose the side the numbers point to, never 언더 by habit.
- Never drop a game, never write 패스 or 쉬어가기 (owner 12/27 09:26 "내가 제일 싫어하는게 패스인데?"), and never raise `p` to get past a bar. A soccer pick under 55% of ANY kind also needs `alt`: compare all of 일반승·핸디·언오버 (every line Betman offers) with their chances and take the likeliest one over 1.31 that is not a weak kind; the card already says 약한 픽.
- NBA key player undecided and the newest injury report could not be read: try again, then set `lu.unc` = the undecided key players and lower `p` by .05 in `lu.pk` (12/27 워싱턴–포틀랜드 went out at 69% with 데이비스 unchecked and missed). The card shows "❓ 출전 확인 안 됨".
- Everything else (배구, KBL, WKBL, NHL) stays as before.

## R1298 second, deeper pass for weak picks — never drop a game (owner 12/24 05:41 "줄어드는거 원치않음 클로드가 빡시게 분석해주면 된다")
Record 12/11~12/23: 경기력 picks with `p` under .55 hit 27 of 55 (49%); .55 and up 111 of 186 (60%). The owner wants 60%+ WITHOUT
fewer picks. So whenever a game's `pk.p` comes out under .55 (new entry, or a re-check run), do a second pass before publishing — no
extra web lookups beyond the slate/ESPN digest/injury report you already have:
1. 결장: the newest official injury report / lineup news (NBA `nbaOff` with its time, NHL goalies, KOVO/KBL articles) — a top scorer or
   starter newly out changes the margin and the total.
2. 연속 경기·휴식 (B2B, days since last game), 3. 최근 흐름 (last 5/10, streak), 4. 상대 전적 this season, 5. 피나클 movement (slate
   `mk` pin probs vs when you wrote).
6. Compare ALL three markets of the game (일반승 ≥1.31, 핸디, 언오버) with the two score models (slate `stats.proj` and `sh`) and the
   Pinnacle chance at Betman's line. Take the market where the most of these point the same way; a side only the market likes is not
   enough (R1290), but when the models AND Pinnacle agree on another market, switch to it.
7. If nothing is better, keep the pick and the honest `p` (never raise `p` to clear .55). Keep every game — no 쉬어 가기 because of this.
When the pick or `p` changes: set the new `pk`, `fit` and that market's `how` row, append one line to `sum` starting
"🔁 HH:MM 재분석 (…확인한 것): " saying what changed and why, and add `"r1298":{"at":"YYYY-MM-DD HH:MM","from":<old pk>,"why":"…"}`.
The site counts picks with `r1298` apart ("🔁 다시 깊게 분석한 픽" line in the 경기분석 record) so the owner can see whether this
gets past 60%. Don't touch games that have started.

## R1297 every game shows a 경기력 확률 (owner 12/24 05:36 "경기력 전경기 확률표시 · 전경기 경기력 배당분석 똑같이 분석")
Every perf entry carries `pk` with `p`, also when Betman's lines are not out yet (미발표): then use the side's 일반승 —
`{"f":"MONEYLINE","ln":null,"l":"승|패","p":<the 경기력 chance written in sum>,"s":...}` (a 반반 game still gets its lean side, honest `p`
near .50~.55). When the lines come out, re-check and switch `pk` to the best market (R1161/R1292) on the next run. Without `pk`
the 경기분석 card shows "경기력 분석 고른 쪽 없음" and no %. Each game gets the same parts: 경기력 (rows + sum ①②③) and the
배당 전문가 시각 paragraph (with 본전 when lines are out). KBL and WKBL games are included again (R1293·R1312).

## Rules
- Never ask for or print API keys or tokens. Everything here is read-only except the push to `claude-picks`.
- Don't scrape sites against their terms (rotowire, flashscore, KBL/KOVO official sites, Naver). WebSearch / WebFetch of
  public prediction pages (Forebet etc.) and the ESPN public API through `snap.sh` are fine.
- Do not change `자동마킹.js` or push to `main` from the daily run.
- No Telegram messages for 클로드추천.

## 🧠 GPT추천 posts (R698)
## 🤖 클로드 분석 (purple, ana.json) — 숫자 계산 방식 (R916, owner 11/16)
Owner 11/16: "클로드분석은 클로드자체분석인데 좀 다르게 분석을 해줬으면 하는데 이때까지는 똑같이 분석하는듯한데? 쫌 다른방식으로 분석해보고 추천픽 만들어줘".
🤖 클로드추천 is a judgement read (news, form, matchup, hit-rate first). 🤖 클로드 분석 must be built a DIFFERENT way — from numbers only:
1. Expected score from the season numbers, 70% season + 30% last 5 games, home edge included:
   - soccer: home goals = (home team's goals scored per game at home) × (away team's goals conceded per game away) ÷ league average; away likewise
     (use all games when a side has fewer than 4 home/away games). Turn the two expected goals into a Poisson score grid → 승·무·패, each
     handicap line, each 언오버 line.
   - basketball: expected points = pace × (own offence + opponent defence) ÷ 200 per side (slate `sh`/`form`, or points for/against per game);
     margin spread 12 (NBA) / 11 (KBL·WKBL), total spread 18 / 15 → 일반승, 핸디, 언오버 by the normal curve.
   - volleyball: each side's set-win rate this season (home +4%p) → match result and set handicap by counting 3-0/3-1/3-2 outcomes; point totals
     from average points per set × expected sets.
   - baseball: runs for/against per game → Poisson.
2. Only hard facts move the numbers: a confirmed absence of one of a team's top two players → that side −8% expected score (soccer: −0.15 goals).
   No story-telling about motivation or "분위기".
3. Then the Betman price: implied chance = (1/odds) ÷ (sum of 1/odds of that market). Edge = model chance − implied chance.
4. Best market (`b`) = the highest model chance among markets with edge ≥ +3%p and odds ≥ 1.31. If none has +3%p, take the highest model chance and
   start `why` with "가치 없음 ·".
5. `why` gives the numbers, in plain words, e.g. "숫자 계산: 예상 스코어 1.7 : 0.9 · 오버 2.5 57% (배당 기준 52%, +5%p) · 최근 5경기 30% 반영".
   Each m entry's `p` is the model chance. Balance comes from the numbers; do not tilt 언더 or 오버 by feel.

Posts with `"by":"gemini"` are old Gemini picks (the 💎 menu was removed 11/16, owner "아예빼도록"); ignore them. Do not make new ones.

Posts with `"by":"gpt"` in picks.json are ChatGPT's picks that 형님 pasted in chat; Claude only mapped them to Betman numbers.
When mapping a GPT 저녁 분석 (17:00 run), only enter games that start by 05:00 KST the next morning; later games are left out (owner, 10/30).
They are not 클로드추천: ignore them when checking "already picked", when counting the day's NBA picks and when writing 낙첨 복기.
Pick independently; a game GPT also picked is fine (the site marks agreement with 🤝).

## Steps
1. Repo: `/home/claude/proto-auto` (clone `hyunduknim/proto-auto` if it is missing). Work in a scratch directory.
2. Slate + own record:
   `tools/claude-picks/snap.sh "slate&h=30" > slate.json`
   - `slate[]`: `d,t` (KST date/time), `sp` sport, `lg` league, `h/a` teams.
   - `mk[]`: `[no, family, line, [[label, betmanOdds]...], overseasProbs, overseasLine]`. `overseasProbs` comes from
     Pinnacle and other sharp books when available.
   - `site`: the site's own pick. `rest`: days since the last game (`r649`; under 3.5 = 휴식 부족). `inj`: NBA key players
     Out/doubtful. `rot`: missing regulars (only about 1 h before kick-off).
   - `nbaOff` (R1173, NBA only): the NBA official injury report the league publishes every 15 minutes. `rep` = report
     time KST; `h`/`a` each have `o` Out, `d` Doubtful, `q` Questionable (player names), `ns` true = the team has not
     submitted yet. Use it next to `inj`; it is newer than ESPN near tip-off. null = no report matched yet.
   - ⚠ R1395 (owner 12/29 08:13 "연장 안함 인제 유료 API는 한개로만"): API-Football and Highlightly end about 1/2~1/3. From then `af` comes from free sources by itself:
     fixtures, line-ups, missing regulars, `xg` and `form` from ESPN, `h`/`a` (결장) for the EPL from the league's own list and for other leagues only if API-Football's free plan lets us read it. `pred` is always null then.
     `af.na` = true (it can be true now too): this league has NO absence list — empty `h`/`a` means "not known", never "nobody out". Search the
     team news of both teams by name (last 3 days) before picking, and write what you found in the 🚑 row; found nothing → say 확인된 결장 소식 없음.
     `af` null = no soccer data for the game at all (일본 FA컵, K리그2, J2 have no free source): same search. Never look for the two old feeds.
   - `af` also carries (R778, owner's paid plan — USE THEM, they are the reason it was bought):
     `keyOut.h/.a` = REGULARS (60%+ starts) out, or missing from the published XI when `keyOut.xi` is true;
     `pred` = API-Football's own 1X2 chances {h,d,a} (null when it is only a template like 10/45/45 — then ignore it); `xg` = goals expected from home/away averages {h,a}; `form` = last 5 (W/D/L);
     `lineupMiss` = regulars missing in the ESPN lineup check (~80 min before). Never back a side that misses clearly more regulars
     than the other (the owner was angry when a 플핸 went to the weakened team). For 언오버 compare `xg.h+xg.a` with the line.
     For 일반승/핸디 compare `pred` with Pinnacle and Betman. Say in `why` which of these you used.
   - `af` (soccer, R768, from the owner's paid API-Football plan): `h`/`a` = players out, each "name(이유)" — 이유 is 부상 / 경고 누적 / 퇴장 징계 / 징계 / 명단 제외 …, a trailing `?` = doubtful; `xi` = starting XI already published. Use it as the main soccer 결장 source: never back a side missing key starters, and say who is out in `why`.
   - `rec`: the 클로드추천 record so far (`sum`) and recent settled picks. Read it: learn from the misses.
2b. **낙첨 복기 first** (owner: "클로드추천을 낙첨복기로 참고하고 분발해야될듯").
   - `rec.needReview` lists the 클로드추천 misses that have no review yet; `rec.recent` holds
     `[post, group, label, odds, status, score, key, why, review]`.
   - For each new miss, write one honest line that says what was missed and the lesson: the real cause (absence,
     draw, a stale overseas probability, a blow-out, pure variance) and what to do differently.
   - Put the lines in `post.json` as `"reviews": {"<key>": "…"}`. publish.sh merges them, and they show on the pick and
     in the 🔁 복기 tab (🤖 클로드추천).
   - With no new post, publish a file holding only `{"reviews": {...}}`.
   - Read all reviews before picking, and don't repeat a pattern that keeps missing.
3. Window: games starting between now+1 h and now+26 h that are not already picked in an earlier post (validate.cjs warns).
   Cover **every sport Betman lists**, not only soccer and NBA (owner: "축구 농구뿐만 아니라 좋아보이는 경기까지 국내것도 해줘"):
   - soccer: EPL, 분데스, 라리가, 세리에A, 리그1, UCL/UEL/UECL, K리그1·2, J리그, A리그, MLS and others;
   - basketball: KBL, WKBL (NBA is handled only by the 07:00 NBA run below);
   - volleyball: V-리그 남녀 and KOVO컵;
   - baseball: KBO, NPB, MLB.

   Domestic games (KBL/WKBL/KOVO/K리그/KBO) usually have no overseas probability. Use these instead:
   - `form` in the slate: `[w, d, l, n, avgGF, avgGA, homeRecord, awayRecord]` per team;
   - rest days and the site's pick;
   - WebSearch team news (foreign players, injuries). Don't scrape the KBL/KOVO/Naver pages.

   Pick a domestic game only when the form gap is clear (for example 4-1 vs 1-4 with a goal/point gap) and the price is
   fair. One or two good domestic picks are better than none, but never pad.
4. OWN ANALYSIS FIRST (owner 11/12 and again 11/13: "클로드추천은 적중률 배당 말고 클로드자체분석으로 픽을 주는걸로 해줘").
   🤖 클로드추천 is Claude's own read of the game, not a copy of the odds or of the site's 적중률:
   - First judge each game WITHOUT any odds, odds-implied probability, Pinnacle number or the site's 적중률/marking:
     season record and standing, recent form, home/away, scoring and conceding, pace, head-to-head, rest and travel,
     injuries and lineups, motivation, matchup. Write down your own chance (%) per market and 2–3 game reasons.
   - Only then open the Betman odds, for three things only: the 1.31 minimum, which line is on offer, and a sanity
     check (15+ points away from the odds → re-check for something missed, then explain the disagreement or pass).
   - Never pick a side because it is the short-priced favorite, because Pinnacle/overseas odds lean that way, or because
     the site marked it. `why` must give game reasons ("최근 5경기 4승, 상대 주전 센터 결장"), never "해외 68%" or
     "피나클 …" or "사이트 적중률 …". The 확률 in each pick is Claude's own number.
   Evidence sources (game facts, not prices):
   - Forebet league pages via WebFetch.
   - NBA: the ESPN summary `predictor` (BPI) and injuries. Find the event id with
     `snap.sh "no=1" "site/v2/sports/basketball/nba/scoreboard?dates=YYYYMMDD" . >/dev/null` (writes `espn_0.json`; read it with `zcat -f`), then
     `snap.sh "no=1" "site/v2/sports/basketball/nba/summary?event=ID|..." . >/dev/null` (up to 20 paths, `espn_<i>.json`).
   - Fixture congestion: midweek European games followed by the weekend. Use WebSearch for team news, rotation and
     injuries.
5. Pick discipline (from the site's record):
   - Soccer 일반승 favorites lose mostly to draws. Prefer 핸디 -1/-2 패 (favorite by ≤1), 플핸 +1/+2, or a draw-proof
     market when a draw is likely.
   - No 유럽대항전 일반승 favorites (46% historically).
   - No soccer 언더 1.5 or lower. 언더 2.5 is allowed again (owner: "2.5언더 살려야되겟다 다 빼는게 아니엿네") when both teams' recent games are low-scoring and no attacking absences point the other way.
   - Minimum odds 1.31 (owner rule from round 131: no 클로드·GPT·피나클 pick below 1.31; publish.sh rejects it). Usually 4–8 picks; fewer is fine. Never pad.
   - At most one pick per game. Groups are `안정형` (확률 우선) and `가치형` (일정 피로 · 결장 · 시장 오차).
   - NBA: mix 일반승 / 핸디 / 언오버 (compare all three per game, pick the best). Put the type in the label, e.g. "[핸디] 올랜도 +2.5 플핸".
   - **R1007 (owner 11/25 15:04–15:09 "농구는 맨날 ❌" → "너무 다빼면 안되" → "35% 미만만 빼기"): NBA posts keep all three markets per game, but a market whose only pickable side is under 35% combined (long-shot 일반승 underdogs when the favourite is 1.31 or less) is left out. ⭐ 추천 = Pinnacle 56%+ for that exact side AND combined 56%+ (핸디 needs Pinnacle 58%+).**
   - **R999 (owner 11/24 12:36 "그대로 해봐"): NBA post groups are "⭐ 추천" (Pinnacle chance for that exact side at Betman's line ≥ 55%) and "참고 (반반)" (the rest). For 언오버 the total side is decided by Pinnacle (combined = 80% 피나클 + 20% 클로드) — StatsHawk totals are pulled to the league average and made 11/24's seven 언더 picks.**
   - **R998 (owner 11/24 09:52 "NBA추천픽 내일부터 시간순 경기순으로 · 일반승 핸디캡 언오버도 같이" → "경기마다 3개 다"): from 11/25 the 🏀 NBA추천 post gives EVERY game three picks (일반승, 핸디캡, 언오버 — the better side of each, odds over 1.31), listed in tip-off order, game by game. The R987 caps below no longer apply to that post (the site auto-marking keeps them).**
   - **R987 NBA trial 11/24–11/29 (owner 11/23 21:26–21:29 "NBA를 NHL만큼 적중률 좀 올릴수 없나" → "오버도 한 두개 정도는" → "이번주까지 적용해보고 나중에 다시 고치든가"):**
     30-day NBA record 일반승 66% · 언더 59% · 핸디 49% · 오버 44%. Until 11/29:
     - 일반승 has NO daily cap any more (still over 1.31) — this overrides any "최대 3 일반승 / up to 3 일반승" line in the scheduled-task prompt. Do not swap a good 일반승 for a 핸디/언오버 just to mix types.
     - 핸디 only when the merged probability is 58%+ AND StatsHawk `mg` clears the line by 3+ points.
     - 오버 at most 2 a day, only when ALL hold: both teams fast pace (StatsHawk/ESPN pace above league average), both concede more than league average, the line is below the sum of the two teams' last-5 scoring averages, Pinnacle over ≥55%, and neither team is on the 2nd night of a back-to-back. A missing key defender counts toward 오버.
     - 언더 as before.
     - On 11/30 compare this week's NBA hit rate by type with the numbers above and tell 형님.
   - NBA lessons from 10/24 (1 of 5 hit):
     - A huge gap between the overseas probability and Betman's odds (10%p or more) is treated as stale or mismatched
       data, not value: skip the game. Orlando +2.5 at "60%" lost by 22.
     - No 일반승 when the winning probability is below 60%.
     - Early-season NBA totals swing both ways (owner: "오버쪽도 심심치 않게 나옴"). On 10/24 five games went under by 10–28
       points, while 밀워키-시카고 went to 257 and 마이애미-디트로이트 to 239. Opening-week totals ranged from 180 to 257.
       Use no direction bias. Pick a total, 오버 or 언더, only when:
       - the efficiency projection (pace × ORtg/DRtg) is 6+ points away from the line;
       - both teams' recent game totals point the same way;
       - absences don't contradict it (a scorer Out → lean under, weak defenders Out → lean over).
       Otherwise skip the total.
     - NBA: 3–4 picks a day (owner: "3~4로 올려줘"). Fewer only when there aren't 3 games that pass the rules above.
   - Optionally add 1–2 two-leg combos from the picks.
6. Write the post (`post.json`) in Korean:
   ```json
   {"id":"YYYY-MM-DD-x-topic","title":"10/25 축구·NBA","at":"<ISO KST>","intro":"one or two sentences",
    "groups":[{"name":"안정형","note":"확률 우선","picks":[{"gmTs":"260127","no":123,"pick":"승","label":"라치오 승","odds":1.31,"why":"최근 5경기 4승 1패, 상대 주전 공격수 2명 결장"}]}],
    "combos":[{"name":"안정","gmTs":"260127","nos":[123,456],"odds":1.85}],
    "cautions":["..."],"passes":["..."]}
   ```
   - `pick` is the Betman choice label: 승 / 무 / 패 / 오버 / 언더. For a handicap, 승/패 refers to the home side with
     the market's line. Example: line -2, 패 = the home team does not win by 2+. Check the label against `mk`.
   - `id` sorts newest first. Use the date of the first game plus a suffix.
7. Publish: `tools/claude-picks/publish.sh post.json slate.json`. It validates and stops on errors: fix them and run again.
8. Tell 형님 in one short message (SendUserMessage): the picks table (경기 · 픽 · 배당 · 한 줄 근거), cautions, and the
   record so far. Mention that it is on the 🤖 클로드추천 tab.

## R1460 NBA 아침 확정 (about 07:27 KST, every morning; owner 12/31 01:13 "NBA농구 추천픽을 너무 일찍 주는거 아님?", 01:15 "8시에", 01:17 "여기말고 사이트로")
By 08:00 KST the site must hold the FINAL NBA pick of every NBA game of that day that starts after 08:00, each checked for absences that morning. Nothing goes to chat: no post, no message, unless the picks could not be confirmed (then one line in the thread).
The site labels it by itself (R1460, page): a game whose `lu` was written that morning (lu.at 06:30 or later and before the tip, entry written that day) shows "✅ HH:MM 결장 확인"; otherwise "⏳ 미리 본 픽 · 8시에 확정" before 08:00 and "⏳ 미리 본 픽 · 결장 확인 전" after. So the label is only true if you really write each game's `lu` this morning.
1. `TZ=Asia/Seoul date` first. `snap.sh "slate&h=8" > slate.json`; keep `lg` NBA games with tip-off after 08:00 that have not started and are more than 5 minutes from the lock. Read claude-picks picks.json fresh (routines write there too).
2. Take EVERY such game, earliest first, also the ones that already have a `lu` from the evening before (the 07:12 run skips those; 12/31 토론토-워싱턴, 피닉스-필라델피아, 골든스테이트-휴스턴 had a 21:42 lu).
3. Absences: the newest NBA official injury report (slate `nbaOff` with its `rep` time, or the PDF of the "NBA 결장 체크" section), then the ESPN injuries page; the official report wins. Check trades and back-to-backs too (12/29 Davis trade). Rules of R1346 hold: a key player undecided and no newer report → `lu.unc` and `p` −.05 in `lu.pk`.
4. Write `lu` = {"at": the real time now, "ch": false, "txt": who is out/undecided for both teams + the report time + "미리 분석 그대로", "adv": which team the absences favour (R1462)}. Change the pick (`ch` true, `lu.pk`, `lu.fit`, `lu.why`, the 🛡 픽 점검 row) ONLY when a confirmed fact changes the chance; the choice is still R1455. Keep `pk`, `pf`, `od` of the 미리 분석 as they are. Never a future time in `at`.
5. Publish with perf.sh before 08:00 (if time is short, publish the earliest games first, then the rest). Leave started and locked games alone. The 08:12 and 10:47 checks run as before.
6. Look at the live site (🎯 list or 경기분석): each NBA game after 08:00 shows "✅ HH:MM 결장 확인". All fine → say nothing. Not confirmed by 08:00 → one line in the thread, no alert.
Combos (R1458): a 2폴더 that pairs a dawn game with a morning NBA game is fixed 25 minutes before its first game, before this check. If the NBA pick changes afterwards the slip keeps the old leg and shows "⚠ 묶은 뒤에 픽이 바뀐 경기: 팀 : 팀"; it is graded on the leg it holds.

## R1460b NBA 새벽 경기 (Fri, Sat, Sun nights about 23:47 KST; owner 12/31 01:56 "혹시나 토요일이나 일요일에 새벽경기나 있을수있으니 그전에 결장자체크해서 추천픽을 만들어주도록")
Weekend NBA games can start before 08:00 KST (e.g. Sat 1/2 07:00 SAS-WAS; Sun 1/3 03:00 CLE-CHA, 07:00 NYK-DEN; Mon 1/4 07:00 DET-DEN, 07:30 CHA-MIL). Each needs a pick on the site and an absence check shortly before its start. A routine wakes this work on Fri, Sat and Sun nights at about 23:47 KST.
1. `TZ=Asia/Seoul date`. `snap.sh "slate&h=9" > slate.json`; keep `lg` NBA games starting from now until 08:00 the next morning that have not started.
2. Game with no perf entry yet: write the full entry now (the usual NBA rules, R1455 choice, 🛡 row, pf/od, lu with the real time). The dawn routine skips games with no entry, so this step is what puts them on the site.
3. Game that already has an entry: re-check absences (newest official injury report first, then ESPN) and write a fresh `lu` with the real time. Change the pick only on a confirmed fact.
4. Publish with perf.sh, earliest game first. Nothing to chat unless the picks could not be made (one line in the thread).
5. Before each start the dawn runs (01:12 for about 01:20~03:20, the dawn routine 02:27/03:27/04:27/06:27 for games 8~95 minutes ahead) check again and write `lu` anew. Starts not covered by those windows (about 00:00~01:20 and 06:02~06:35) rely on the 23:47 check, so for those games make step 3 the last word.
The site (R1460) shows a game at 08:00 or earlier as "✅ HH:MM 결장 확인" only when its `lu` was written in the 3 hours before the start; otherwise "⏳ 미리 본 픽 · 경기 전에 결장 확인". So a game from 03:00 on needs a dawn-run `lu`, not only the 23:47 one.

## NBA 결장 체크 (one run a day, about 06:52 KST)
The owner asked for a daily NBA absence check posted on 클로드추천 ("매일해줘서 클로드추천에 넣어주면 좋겟는데"). After a week
he saw no early-morning NBA games and moved the run to 07:00 ("NBA 새벽시간은 없는듯하다 8시에 시작되니 매일 오전7시로 변경").
- The run (about 06:52, post up around 07:00) covers every NBA game tipping off from 07:15 to 14:00 KST and is the only NBA
  pick run. Most statuses are decided by then; mark a still-doubtful key player "(경기 전 확인)".
1. `tools/claude-picks/snap.sh "slate&h=9" > slate.json`. Keep the NBA games (`sp` 농구, `lg` NBA) whose KST tip-off
   time is inside this run's window. If there are none, stop: publish nothing and send nothing. `inj` shows what the site itself has detected (key players Out = `h`/`a`, doubtful = `hq`/`aq`). `nbaOff` is the NBA official injury report for the game (Out `o` / Doubtful `d` / Questionable `q`, `rep` = report time KST) — when it is there you can use it instead of fetching the PDF yourself. `site` shows
   the site's pick and grade; a 추천 backing a team with a key player Out is dropped to 일반 automatically.
2. Current posts: `gh api -H "Accept: application/vnd.github.raw" "repos/hyunduknim/proto-auto/contents/picks.json?ref=claude-picks"`.
   Find the earlier 클로드추천 picks on today's NBA games.
3. ESPN, for each game: get the event ids from the scoreboard for the US date(s), then read the summaries with `snap.sh`
   (see step 4 above). From each summary read `injuries` (Out / Doubtful / Questionable / Day-To-Day) and `leaders` (the
   team's key players), plus `predictor` (BPI). WebSearch the latest injury news only when it is unclear.
   **Keep it short (owner: "핵심만 간단히", "세줄까지 괜찮음"):** `intro` is one short sentence. `cautions` has at most
   3 lines in total, and only the absences that matter: key players Out or doubtful, and affected 클로드추천 picks.
   Example: "보스턴: 테이텀 결장 → 기존 #57 주의". Games with nothing notable go into one `passes` line, or are left out.
   The site shows these posts in large text.
3b. **NBA 추천 mix (owner: "NBA 일반승 핸디캡 언오버를 섞어서 추천"):** in the same post, add picks for this window's NBA
   games that have no 클로드추천 pick yet. For each game, compare all three markets (일반승, 핸디, 언오버) and take the one
   with the best overseas probability and value. Mix the types across the day instead of all 일반승. Inputs:
   - overseas probabilities in `mk`;
   - the ESPN predictor;
   - absences;
   - for totals, the site's efficiency projection (pace × ORtg/DRtg, shown as "효율 기준 예상" on the card).
   - **StatsHawk team numbers, every game (owner 11/6: "써서 다시 재분석해줘 안썼다는게 놀랍네"):** the slate `sh` field gives the
     expected score from StatsHawk 공격·수비 효율 and 경기 속도 (`ph`:`pa`, total `t`, margin `mg` = home − away, `n` = games
     played, `ko` = key players out). Compare `t` with the 언오버 line and `mg` with the 핸디 line for every game, and quote it in
     the 근거 (e.g. "스탯호크 예상 113:110, 합 223 → 언더 231.5 쪽"). With `sh` null (team not matched), say "팀 기록 없음".
     The site's own marking blends the same projection in at 20%.

   **Read every candidate game's ESPN injuries first.** Never back a side whose key player is Out. (On 10/24 #92
   골든스테이트 승 was picked although Butler, Porzingis and Moody were Out.)
   Put the type in the label: "[일반승] 골든스테이트 승", "[핸디] 올랜도 +2.5 플핸", "[언오버] 레이커스-클리퍼스 언더 228.5".
   3–4 NBA picks a day, all in the 07:00 run, one per game; skip games with
   no edge. Groups are 안정형 and 가치형.
4. Write a post with `"kind":"injury"`. It uses `"id":"YYYY-MM-DD-y-nba-injury"` and
   `"title":"M/D NBA 결장 체크·추천"`, with today's KST date.
   - `cautions`: one line per game that has notable absences. Example: "보스턴-뉴욕: 보스턴 테이텀(Out), 뉴욕 없음 →
     보스턴 공격 약화". Mark the game with "⚠ 기존 클로드추천 #no 영향" when an earlier pick is affected, saying whether the
     pick still holds. Earlier picks stay on the record; never delete them.
   - `passes`: games with no notable absences, in one or two lines.
   - `groups`: 0–3 new NBA picks only, for games not picked yet, where an absence makes a side clearly better or worse
     than its Betman odds. Picks follow the same rules as above. No picks at all is fine.
   - `intro`: how many games were checked, and whether the site's own check flagged anything.
5. Publish with `publish.sh post.json slate.json`. A notes-only post (no picks) is allowed.
6. Send 형님 a short SendUserMessage: the key absences, any affected 클로드추천 picks, new picks, and a pointer to the
   🤖 클로드추천 tab.

## 🎲 역배후보 (R951, owner 11/20 21:19 "역배후보 만들어봐 · 모든종목 다 포함")
Every Claude run (새벽 해외축구, 아침 NBA, 평일·주말 국내경기) ends with this step, for the games in that run's own window (the 아침 NBA run also looks at NHL games in its window).
- Underdog = the side Betman prices at 2.20 or more on 일반승 (or a 플핸 at 2.00+ that only needs the underdog not to lose by much). Owner 11/22 09:19 "왜 역배후보는 아직까지 없음? 만들어줘": aim for ONE pick every run — the single best underdog in the window that clears the bar below. Post nothing only when no underdog has any concrete reason.
- R984 (owner 11/23 11:47 "역배후보 하루에 1~3개까지 만들어줘"): 1 to 3 underdog picks per KST day across all runs. Before posting, count today's posts whose id contains "-upset-" in picks.json: 3 already → post nothing. Each run posts at most 1. The day's LAST run (평일 국내 17:38, 주말 국내 12:38) must make sure the day has at least 1: if none was posted yet today, post the best underdog in its window even when the edge is only ≥ 1.5%p, as long as there is a concrete game reason; say "(오늘 최소 1개 · 기준 완화)" at the end of why.
- Own chance first: from the game reasons only (결장 on the favourite, back-to-back or fixture congestion, motivation gap, the underdog's recent form and home record, matchup), write your own chance for the underdog WITHOUT looking at odds.
- Then compare with the odds: implied = 1 / Betman odds. Pick when own chance − implied (Betman, margin removed) ≥ 3%p AND there is at least one concrete game reason (a named absent player, rest-day gap, etc.). "Odds look high" is never a reason.
- The underdog pick may be in a game already picked in the main post (validate.cjs only warns).
- Post: id "YYYY-MM-DD-upset-<slot>" with slot n (해외축구), a (NBA/NHL), k (평일 국내), b (주말 국내); title "M/D 🎲 역배후보"; one group "역배"; 확률 = own chance; why = "클로드 NN% vs 배당 NN% (+N%p) · " + the concrete reasons. Publish with tools/claude-picks/publish.sh like any post. It shows on the site's 🎲 역배후보 tab with its own record (kept out of the main Claude record) and gets Telegram alerts.

## 핸디캡 이름 쓰는 법 — ONE form (R1400, owner 12/29 18:37 "전에 말했는데 또 안지켯네 / 마핸을 -(배당)마핸 / 플핸을 +(배당) 플핸 표시해주기"; he asked 12/21 and 12/22 too)
Everywhere — labels, rows, sum, how, fit, lu.txt, lu.why, tips, league articles: **"<team> -9.5 마핸"** or **"<team> +7.5 플핸"**. The number with its sign first, the word right after it, from the side that WINS the bet ("번리 -1 패" is written "링컨 시티 +1 플핸"). 배구 sets the same: "대한항공 -1.5 마핸".
Never: "마핸 -9.5", "-9.5 승", "번리 -1 패", "포틀랜드 -6.5는", "플러스 핸디캡", "마이너스 핸디캡". A 3-way 무 stays "핸디 무 (홈 -1)". Keep `pick`, `line`, `pk`, `mx` exactly as Betman has them — only the words change. perf.sh turns old forms into this one before saving (hc_words.cjs), and the site does the same; write it right anyway.


## ⚽ R991 해외축구 trial 11/24–11/29 (owner 11/24 00:25 "축구도 신경 좀 써줘 NBA처럼")

**R1008 (owner 11/25 20:29 "해외축구도 하키처럼 피나클로 하나?" → "1,2번 섞어서 최적으로 맞춰줘 대신 경기를 너무 줄이지는 말고"):** Claude's own soccer numbers ran high (핸디 said 63% → hit 50%; 일반승 said 54% → hit 38%). From 11/26 the hourly soccer post uses combined = 60% Pinnacle + 40% Claude; pick at combined 57%+ AND Pinnacle 54%+ for the same side (핸디 Pinnacle 56%+; UCL/에레디비시 combined 60%+); opposite sides → pass; no Pinnacle number → own view 62%+. Why starts "피나클 NN% · 클로드 NN% → NN% · ".
**R1013 (owner 11/26 06:24 "확률 위주로 가자 하키처럼 적중률 70이상 가보자"):** soccer picks need the Pinnacle chance for that exact side at Betman's line: 일반승 62%+ · 오버 63%+ · 언더 67%+ · 핸디(3-way) 66%+ (UCL/에레디비시 +2), plus Claude's own 55%+ for the same side; no Pinnacle → no pick. NBA ⭐ needs Pinnacle 63%+ (핸디 65%+) and Claude 55%+. Check on 11/26's slate: 9 of 40 foreign soccer games qualified.
**R1012 (owner 11/26 06:20–06:21 "바꿔줘" → "제한은 없애자 모든제한해제"):** no daily count limits for soccer 언더/오버/플핸 picks (the old 3-언더, 2-오버, 2-플핸 caps are gone); probability bars stay. Pinnacle 58%+ 오버 2.5 hit 68% vs 언더 2.5 61% on 7,300 European games, so when Pinnacle is 58%+ an 오버 only needs no main striker/creator out.
**R1008b (owner 11/25 20:31 "너무 언더위주로도 가지말고"):** at most 3 soccer 언더 picks a day; 언더 2.5 needs combined 60%+; within 3 points prefer the other market.
30-day foreign soccer record (site auto picks): 일반승 65% · 언더 61% · 핸디 56% · 오버 53%; worst leagues UCL 36%, 에레디비시 42%.
- Picks go up about one hour before each kickoff (hourly runs), so use the announced starting lineups when they are out (ESPN match page / team news). A key player missing from the lineup → re-check the pick or pass.
- 일반승 is fine when the favourite is clear and the draw risk is low; do not swap a good 일반승 for a 핸디/언오버 just to mix types.
- 핸디 only at 58%+ own chance. 오버 at most 2 a day, only at 56%+ with both teams scoring and conceding freely in their last 5 and no attacking absences.
- UCL and 에레디비시: pick only at 60%+; otherwise pass.
- Each hourly run posts with the SAME daily id "YYYY-MM-DD-n-soccer" and `"merge": true` in post.json, so publish.sh adds the new picks to the day's post instead of replacing it.
- On 11/30 compare this week's soccer hit rate by type with the numbers above.


## 📊 R1000 확률 보정 (owner 11/24 12:57-12:58 "더 좋은 방법이 없나?" → "메뉴에 보이게 만들어줘")
Every Claude run, before picking: `tools/claude-picks/snap.sh pub > pub.json` and group the graded picks in `pub.r662.posts` (st hit/miss)
by sport (농구/배구/축구) and type (일반승 · 핸디 · 언더 · 오버). For any group with 5+ graded picks whose actual hit rate is more than
5%p BELOW the average 확률 Claude claimed, require 5%p more own/combined chance for that type in this run (and say so in one line of the
post's cautions, e.g. "농구 언더는 최근 25% 적중이라 기준 +5%p"). The site shows the same table under 🔥 배당 급변 · 경기 전 점검.
Also look at `pub.r1000.steam` (🔥 Pinnacle moved, Betman did not): such a side is a strong candidate — mention "🔥 피나클 급변" in its why.

## 🤖 클로드 경기력 분석 (R1049, owner 11/29 16:30 "경기력분석에 전경기를 클로드가 경기력 데이터분석을 철저하게 디테일하게 다시 만들어줘")
Every Betman game gets a Claude-written 경기력 분석 that replaces the automatic one on the site card (📝 경기력 분석 → 🤖 클로드 경기력 분석).
- Key: `"<gmTs>|<home>|<away>"` with home/away exactly as the slate shows them (one entry per game, not per market).
- Fields: `d` (game date), `rows` (6–10 rows `[label, text]`), `sum` (one-line verdict), `edge` (홈 / 원정 / 비슷), `fit` (which market fits the data, one line — 일반승 / 핸디 / 언오버 with the line, or "패스").
- Rows to cover when the data exists (skip a row only when there is truly nothing): 📈 최근 흐름 (last 5–6 results with scores, goals/points for-against), 🏟 홈·원정 (split records), 📊 시즌 지표 (soccer: xG for/against, shots, possession; basketball: ORtg/DRtg/pace/net; volleyball: set record, attack/receive; baseball: starter ERA/WHIP, bullpen), 🚑 결장·선발 (named players and their role; confirmed lineups when out), 🗓 일정·체력 (rest days, back-to-back, travel, midweek cups), 🤝 상대 전적 (last meetings with scores), 🎯 동기 (table position, title/relegation/playoff race, derby, rotation risk), ⚔️ 매치업 (style vs style, the key matchup), ⏱ 흐름 (first-half/second-half pattern, late goals/points), 💹 배당 (Pinnacle chance and how Betman compares — one line, never the main reason).
- Korean, plain everyday words, specific numbers and names; no "피나클이…" as a reason. No pick ⭐/grade — this is analysis; the `fit` line says what the data supports.
- Publish with `tools/claude-picks/perf.sh perf.json` (merges; entries older than yesterday dropped).

### R1306 짧게 · 쉽게 · 사실만 (owner 12/25 03:15 "분석글이 제대로 쫌 팩트있게 … 가끔가다보면 이해못한 글이 있어가 나도 혓깔려 / 팩트체크하고 너무긴글말고 핵심글로만") — every sport, every run
This block wins over R1270–R1273, R1049b, R1236, R1297, R1303 and the task prompts wherever they ask for a longer text or other words ("9~12 sentences", "본전", "후한/제값/짠"). The number of lookups stays as in R1270–R1273.
`sum` = 4 short paragraphs joined with \n, 200–420 characters in all (never over 450):
- ① who is better: this season's rank and record. ② the one or two facts that decide this game (a missing or new player, the head-to-head). ③ how it should go and the chance of YOUR pick in %. ④ starts with "배당 전문가 시각:" — "<pick>가 1.72배입니다. 100번 중 59번 맞으면 손해가 없는데 58번쯤으로 봐서 배당이 알맞습니다." then the choice; when chance × odds is under 0.92 say "배당이 낮습니다. 쉬는 게 낫습니다."
- Lines not out yet → ④ is one sentence: "배당이 아직 안 나왔습니다."
WORDS the owner can read at once: sentences under about 50 characters, full team names, the line said as a result ("3점 이상 이기면 적중"). Do not use 본전, 제값, 짜다/짠/짭, 후한, 마진, 역배, 커버, 페이스, 백투백 (write 이틀 연속 경기), %p, EV, 오즈.
FACT CHECK before publishing — read the finished text once more against its sources:
- every number and name must be in the slate or in an article you opened this run or that the entry names in `fc`; if not, delete the sentence. Never "아마", never a guess about line-ups. Not known yet → say it once: "출전은 아직 모름".
- season rank and record as of the last game played; head-to-head of THIS season with the right winner and place; a new or replaced foreign player looked up again even if yesterday's entry had it.
- `sum`, `rows`, `fit`, `how` and `pk` all say the same pick and the same %. `p` = the % in ③.
- 100 ÷ odds, rounded up, is the "100번 중 N번" number. Compute it.
Add `"fc":["source and date", …]` (1–3 short items: where the key facts were checked). perf.sh refuses new entries without it, longer texts and the words above.
`rows` as before (6–8, one short line each, 🚨 변수 included); `fit` = "<pick> (배당) — 언제 맞는지".
Example: "① 소노(7위)가 꼴찌 현대모비스(10위)보다 4경기 반 앞섭니다. 모비스는 원정에서 3승9패로 약합니다.\n② 이번 시즌 두 번 만나 소노가 13점, 7점 차로 모두 이겼습니다.\n③ 소노가 5점쯤 앞설 것으로 봅니다. 3점 이상 이길 확률은 58%입니다.\n배당 전문가 시각: 소노 -2.5가 1.72배입니다. 100번 중 59번 맞으면 손해가 없는데 58번쯤으로 봐서 배당이 알맞습니다. 그래서 소노 -2.5를 고릅니다."

### R1308 한 경기에 픽 하나 (owner 12/25 04:36 "추천픽은 가스공사승 클로드는 LG플핸인데 이런 이상한 픽말고 제대로 만들어줘 또 날 헷깔리게 만드는 픽말고") — every sport
- One pick per game, and the whole text argues for that pick only. Never name a second option of the same game ("… 도 좋음", "둘 다 맞습니다"), never a plus handicap for one team while the text says the other team is better.
- Look at the slate's site pick first. Take another side only with a checked fact AND a price reason; otherwise use the same pick (same market and line) as `pk`.
- No overseas price: your `p` may differ from Betman's own chance (100 ÷ odds with both sides scaled to 100%) by at most 3 points unless a checked line-up fact explains more. (12/25 LG +4.5 was given 56% against 49% with no such fact.)
- `how` = plain chance of each market, no second recommendation.
- A 클로드추천 post (post.json) of the same game carries exactly the same market, line, side and % as the entry's `pk`. If `pk` changes before kick-off, republish the post with the same id.

### R1307 픽이 바뀌면 이유를 한 줄로 (owner 12/25 03:27 "선발명단바뀐뒤 추천픽이바뀌면 바꼈다고 글로 만들어줘") — every sport, every `lu`
The site tells a changed pick in words: "추천픽이 바뀌었습니다 · 처음 A → 지금 B · 이유: …". For that:
- never overwrite the entry's original `pk`; the changed pick goes only into `lu.pk` (the site compares the two).
- when `lu.pk` differs from `pk`, add `"why"` to `lu`: ONE plain sentence, 10–110 characters, the checked fact that changed the pick, e.g. "토론토 센터 푀틀이 결장으로 확정돼 멤피스 쪽으로 바꿨습니다." Words as in R1306. perf.sh refuses a changed pick without it.
- news but the same pick → `ch` true, `lu.pk` equal to `pk` (its `p` may move); `why` = that news in one line.
- change the pick only for a real reason (someone out or back, the line moved), never to look busy.

### R1270–R1273 (text length and words replaced by R1306 above) 핵심만, 적당한 분량, 사용량 적게 (owner 12/22 23:13 "빡시게 분석" → 23:39 "전종목 경기력분석 배당분석 꼼꼼하고 디테일하게" → 23:49 "사용량 너무많이 안나오게 만들어줘봐 그리고 분석글 핵심만 나오게 너무 줄이진 말고 적당량글로"; the last one decides) — every sport
This block wins over the length and lookup numbers of the task prompt. perf.sh checks new entries from 12/23 on.
USAGE
- At most 2 lookups per new game (1 when more than 10 games are waiting). One page or search serves as many games as it can: one injuries page per league, one standings page per league. NHL: 3 lookups for the whole slate (standings, starting goalies, one odds/injury page). KBL/WKBL/V-리그 (R1265): ONE search per team, "<팀명> 외국인 선수 아시아쿼터 부상 복귀 합류". A third lookup only when a star's status is unclear and would flip the pick.
- Slate data first (form, stats, sh, nbaOff, mk). Never look up what the slate already has. Never re-read a page. Do not rewrite an entry whose facts did not change. Write all entries of a run in one perf.json and publish once (twice only when a start time forces it).
TEXT — `sum` about 550–800 characters, never over 900 (NHL about 450–650)
- ① 전력 비교: 2 sentences. ② 결정 요소: the 3 that decide this game, 1 sentence each (2 for the biggest). ③ 경기 흐름: expected score, the main risk, your chance. ④ "배당 전문가 시각:" 3–4 sentences: the pick's odds, "본전 N번" (100 ÷ odds) against the overseas chance (or your own when there is none), which option is 후한/제값/짠, a clear price move if there was one, then "가장 나은 선택은 … — 확신 …(what would change it)". The site already shows every price in a table, so do not list them all.
- 6–8 rows, one short line each, always with "📊 시즌 순위" and "💹 배당"; NHL also "🥅 선발 골리" (name, record, 막는 비율, 확정/예상; a back-up is not automatically worse).
- No general sentences, no repeating a row in the text, plain words.
BEFORE `pk` (thinking only, no extra lookups): do the season numbers still hold with today's absences? · is another option of the same game better (NBA home 일반승 under 60% and sides with a key player out are weak, R1269)? · if the overseas price moved 3 points or more against the pick without a reason you can name, lower `p` toward it. Never raise `p` because of a winning run. No game is dropped because of this block.

### R1303 🚨 변수 줄 — every sport (owner 12/24 13:37 "변수추가해서 이상한낌새있음 넣어주는거야" → 13:41 "NBA말고 전종목에다가 … 변수추가를 확대분석 만들어줘")
Every NEW entry (all sports, NHL too, games from 12/25) has a row `["🚨 변수", "…"]`, one line of at most about 90 characters: the one or
two concrete things most likely to break YOUR pick, with a name or number. Think against the pick, by sport:
soccer — rotation around a cup or European game, a new coach, relegation or title pressure, a missing keeper or centre-back, many draws, pitch or weather;
volleyball — foreign or Asian-quarter player form or change, setter change, three games in a week, a long run of five-set matches;
basketball — a star undecided, back-to-back or travel, weak home or road record of the picked side, a hot opponent, garbage-time minutes;
hockey — goalie not confirmed or a backup, back-to-back, overtime habit, a top scorer out.
Use what you already looked up; no extra lookup only for this row. Nothing real found → write "뚜렷한 변수 없음 (확인한 것: …)", never invent one.
If the variable is serious enough that you would not bet on the pick yourself, lower `p` honestly or choose another market; keep the game.
The site shows this row in the 🚨 이상한 낌새 box under the 최종 픽. perf.sh refuses a new entry without it.

### R1291 NBA 데이터 한 번에 (12/23 형님 "그냥 클로드가 분석 빡시게 해줘 쫌 적중좀하게")
- Before writing NBA analyses, run `tools/claude-picks/nba_espn.sh <US date YYYYMMDD>` once (the US date of the games: KST 12/24 morning games = 20261223). It counts as ONE lookup for the whole slate and gives, per game: records (total/home/road), PPG and points allowed, last 10, last 5 with scores, days of rest (1.0 = back-to-back), this season's series with scores, injuries with return dates, ESPN BPI and line, team leaders, plus a conference table of the teams playing.
- Use it for the 📊 시즌 순위, 📈 최근 흐름, 🏟 홈·원정, 🚑 결장, 🗓 일정·체력 (always say who plays on a back-to-back), 🤝 상대 전적 rows. Then spend the per-game web lookups only on what it cannot settle (a star listed Day-To-Day or Out with today's return date, rest days of stars on back-to-backs).
- Cross-check the slate `nbaOff` official report: a player Out there but missing in ESPN (12/24: 멤피스 Ty Jerome) is Out.

### R1265 외국인·아시아쿼터 선수 확인 (owner 12/22 11:42 "3가지 다") — KBL · WKBL · V-리그 (남·여), every run
- Why: on 12/21 our 하나은행–신한은행 analysis and its 18:15 re-check both said "새 소식 없음" and took 하나 +2.5, but 신한 had signed Asian-quarter player 델라로사, who made her debut that night; 신한 won 72-47. One foreign player decides these games.
- For EACH team of every KBL/WKBL/V-리그 game, run a search with the team name (not one search for the whole league): "<팀명> 외국인 선수 교체 부상 복귀", "<팀명> 아시아쿼터 합류 데뷔". Read news of the last 7 days. This wins over "one WebSearch per league" in the task prompts. Never the KBL/WKBL/KOVO official sites or Naver/Daum relay.
- New analysis: add one row ["🧩 외국인 선수", "<홈> 이름(상태) · <원정> 이름(상태)"] — who plays, who was replaced, joined, returns or is out. A new or returning player goes into `sum` ② and into the pick; when it cannot be confirmed, write "확인 안 됨" and mark the pick 약.
- Pre-game check (`lu`, 경기력 분석 · 경기 직전 다시 확인 · 선발 재확인): `lu.txt` must say what this check found, e.g. "외국인 선수 변동 없음(마레이·굿윈 정상 출전)". A foreign or Asian-quarter player who joins, returns or is out and is not in the 미리 분석 → `ch` = true and judge the pick again.
- perf.sh refuses new entries without the row and new `lu` texts without this check.
- R1290b (12/23 소노–가스공사 review): only write a player under a team when the article you read names that player AS that team's player this season. Never take names from an article about the team's last opponent (the 12/23 row said "가스공사 존 무니" — 무니 plays for 정관장, 가스공사's opponent on 12/20; 가스공사's foreign players are 알루마·라건아). Also check the head-to-head of THIS season and say it in `sum` ① or ② (소노 had beaten 가스공사 2-0 and 5 straight at home).
- R1292 (owner 12/23 21:34, 배구 from 12/24): the site marks a 배구 일반승 only when this analysis' `pk` (or `lu.pk`) backs the same team — that team's 일반승 or its MINUS 세트 핸디; a plus 세트 핸디 or 언오버 `pk` means no 일반승 mark, and 언오버 is never auto-marked. So add `pk` to every 배구 entry as soon as Betman's lines are out (step 2b), and pick the side honestly.
- R1290 (owner 12/23 "후보 넣기"): when a KBL/WKBL game has no overseas price, the site does not auto-mark that game's 일반승 if this analysis' `pk` (or `lu.pk`) backs the other team. So `pk` must be an honest side: on a 반반 game prefer a 언오버 `pk` or a 플러스 핸디 for the side you really think covers, and never pick a side only to match the market.

### R1049b (owner 11/29 21:22 "경기력에 모든종목에 다 해주고 데이터분석 추가 글을 조금간단하게 하되 결론은 아주 자세하게")
- Every sport Betman lists (축구·농구·배구·야구·하키·미식축구…).
- `rows`: 5–7 rows, each ONE short line (about 60 Korean characters max) — the key number or name only.
- `sum`: a DETAILED conclusion, 5–8 sentences (use \n between paragraphs): who is better and by how much, the 3 deciding factors with numbers/names, how the game is likely to go (expected score or margin, tempo, when goals/points come), the main risk that would break the call, and how confident you are.
- `how`: 3 items `[["일반승","…"],["핸디","…"],["언오버","…"]]` — one stance line per market with the Betman line (e.g. "베트맨 -1.5 패 쪽, 원정이 한 골 차로 버틸 확률 높음").
- `fit`: the final one-line recommendation (or "패스 — 이유").

### R1236 집중 분석 — NBA·NHL·국내 농구·배구 (owner 12/21 13:31 "이번주는 해외축구가 별로없으니 NBA NHL 국내경기 위주로 빡시게 분석쫌 부탁한다")
For NBA, NHL, KBL, WKBL and V-리그(남·여) games this section wins over the lean limits (about 2 lookups per game, 5–7 rows,
9–12 sentences). Soccer keeps the old rules. R1161 (`pk` rules), `fit`, `how`, the `lu` add-on and R1215 timing are unchanged.
The site (R1236) now shows this `sum` itself as the ✅ 클로드 결론 on 농구·배구 cards (the 배당 전문가 시각 paragraph goes to 🧠),
and keeps up to 3,200 characters and 12 rows.
- Lookups: up to 5 per game (one page may cover a whole slate). Use the slate first, then:
  - NBA: slate `nbaOff`/`inj`/`rot`/`rest`/`sh`; the official injury report PDF (rule in "NBA 결장 체크"); ESPN injuries page;
    ESPN public API through `snap.sh "no=1" "<paths>" .` (team schedule = results with scores and dates, standings = home/road
    and last 10, team stats).
  - NHL: NHL.com "NHL On Tap", ESPN standings (GF/GA, home/road, last 10, streak), Daily Faceoff starting goalies.
  - KBL/WKBL: `aps_kr.json` "ctx" on the apifootball branch (season total/home/away points for/against, last 5 with scores and
    dates, h2h, table) + one WebSearch for foreign-player and injury news. KOVO: one or two WebSearch lookups (set record, last
    results with set scores, foreign/아시아쿼터 player status). Never the KBL/WKBL/KOVO official sites or Naver/Daum relay.
- `rows`: 8–10 rows, one line each (about 90 Korean characters max), numbers and names only. Cover, when the data exists:
  📊 시즌 (record, rank, points for/against or 승점률) · 📈 최근 5~10경기 (W-L, scores, average margin, streak) · 🏟 홈·원정 split ·
  🛡/⚡ 공수 지표 (NBA ORtg·DRtg·pace or net; NHL PP%·PK%; volleyball 세트 득실·공격 성공률) · 🚑 결장·선발 (each Out/Doubtful
  player with his season points/minutes or role; NHL starting goalies with SV%/GAA; 국내 외국 선수 상태) · 🗓 일정·체력 (rest days
  for BOTH teams, back-to-back, 3 games in 4 nights, travel) · 🤝 상대 전적 (this season's meetings with scores) · ⚔️ 매치업 ·
  🔢 예상 점수 (from home/away splits, adjusted for absences) · 💹 배당.
- `sum`: about 1,000–2,000 characters (about twice the old length), 4 paragraphs separated by "\n":
  ① 전력 비교 — 3–4 sentences with season AND recent numbers, and where they disagree (e.g. a 4-game win streak built at home).
  ② 결정 요소 — four items (첫째~넷째), each with names and numbers: absences and what the player gives, rest/back-to-back,
     home/away split, head-to-head, matchup.
  ③ 경기 흐름 — expected score (show how: home team's home numbers vs away team's road numbers, absences), tempo, when it is likely
     decided (quarter/period/set), the main risk that breaks the call, and "경기력만 보면 100번 중 N번" for the side you favour.
  "배당 전문가 시각:" paragraph — as before (Betman vs Pinnacle/HL average, generous or stingy, best option, confidence).
- Never make up a number or a name; leave a row out when its data is missing. When season and recent form disagree, say so.

## R1056 검증 (12/2, owner "깃허브 인기소스 … 진행")
football-data.co.uk 17 leagues × 5 seasons (2021/22–2025/26), 27,000 games with Pinnacle closing odds:
- Margin removal: power method stays best (log-loss 1X2 .98530 vs Shin .98540 vs proportional .98581; Bet365 .99030 / .99048 / .99123; a Betman-like 15.7% margin .99026 / .99052 / .99239). Keep the power method (R1011); never the plain proportional one.
- Pinnacle closing chance → real hit rate: 일반승 favourite ≥58% 71.0% · ≥60% 73.3% · ≥65% 77.2% · ≥70% 80.8%; 오버 2.5 ≥58% 65.8% · ≥60% 67.7% · ≥65% 72.0%; 언더 2.5 ≥60% 63.2% · ≥65% 66.9% · ≥70% 68.1% (an 언더 rarely hits 70% however strong — prefer 일반승/오버 when close); 2-way half-goal handicaps ≈52% (coin flip).
- Draws: Pinnacle 27.1% vs actual 26.4%.

## R1057 농구 메인 픽 (owner 12/2 10:38 "농구 종목 확률60이상으로 만드는게 목표임 · 진행")
- Record so far: site basketball 일반승 61% (NBA 105 picks), 핸디 44%, 언오버 56%; Claude 일반승 64%, 핸디 47%, 언오버 51%.
- (KBL/WKBL: see R1111 below — at most one pick per game, passing allowed.) Every basketball post (NBA "a-morning", 국내·월드컵 "q-nba") gives each game exactly ONE 메인 픽 = that game's highest combined chance, but a 핸디 is the 메인 픽 only when there is no pickable 일반승 or 언오버 (back-calculated 메인 픽: 일반승 23/33 = 70%, 언오버 24/50 = 48%, 핸디 8/22 = 36%). Owner 12/2: the 1.31 minimum stays, so a game whose favourite is 1.31 or less takes the better 언오버. Groups: "⭐ 추천" (메인 픽 that clear the ⭐ bar), "🎯 경기별 메인" (the other 메인 픽), "참고 (반반)" (the rest). The site stores the group kind (⭐ 1, 참고 2, 메인 3) and the 🏀 농구 tab headlines the 메인 픽 record (⭐ + 🎯), goal 60%+.
- NBA runs also read the official NBA injury report PDF once (ak-static.cms.nba.com/referee/injury/Injury-Report_YYYY-MM-DD_HH_MMPM.pdf, US Eastern time, newest one); it wins over ESPN when they differ.
- Site auto-marking (자동마킹.js R1057): basketball never swaps a 일반승 for a 핸디/언오버, a 핸디 counts 6%p lower against the same game's 일반승, and the day balance never pushes 일반승 out.

## R1074 — 국내 농구·배구 해외 배당 평균 (Highlightly, 12/5) — ⛔ NOT USED since 12/28 (R1353·R1380)
- KBL, WKBL and V-League (men/women) have no Pinnacle line. tools/apifootball/aps_kr.py now also stores Highlightly's prematch
  odds (up to ~40 bookmakers, margin removed per bookmaker, then averaged) in aps_kr.json "odds"; the site attaches them as the
  overseas chance (weight .6). In the slate, `mk[...][4]` then holds that average and `mk[...][6]` says "HL평균NN곳"
  (Pinnacle lines have no such mark). Odds usually appear on game day.
- Use it like the Pinnacle view in the KBL/WKBL and domestic runs, but remember it is a soft-book average, not Pinnacle.
- One voice per game: KBL/WKBL are picked only by the 🏀 국내농구 run (q-nba); the 국내경기 runs skip them, and no Claude post
  (역배후보 included) may contradict a Claude pick already posted that day for the same game.

## R1111 — 국내농구 1경기 1픽 (owner 12/11 08:11 "그렇게 해줘") — ⛔ the Highlightly 58% rule and passing are NOT USED since 12/28; pick by R1353·R1380·R1366
- Why: Claude KBL/WKBL picks hit 19/58 (33%) vs NBA 66/105. Three near-coin-flip picks per game shared one read (one wrong
  read lost 2-3 picks), there was no market anchor before 12/5, and foreign-player news was often days old.
- The 🏀 국내농구 run (q-nba) now gives each KBL/WKBL game AT MOST ONE pick, 일반승 or 언오버 only (no 핸디, no 참고 group).
  It picks only when Claude's own chance AND the Highlightly overseas average (`mk[...][4]` with "HL평균NN곳" in `mk[...][6]`)
  are both 58%+ on the same side, with Betman odds over 1.31. Otherwise the game is passed. This replaces, for KBL/WKBL only,
  the 11/30 "경기 축소나 패스는 안됨" rule and the R1055 blend.
- Also pass when there is no HL average for that market, or a foreign player's or key player's status is unclear.
- 확률 = 40% 클로드 + 60% HL평균. Groups: "⭐ 추천" (확률 64%+, both views 60%+) and "🎯 경기별 메인" (the rest).
  Passed games go in "cautions" as "패스: 팀-팀 · 이유". A post with only cautions is valid.
- Team numbers: aps_kr.json (apifootball branch) now has "ctx", one entry per KBL/WKBL game today/tomorrow (Highlightly,
  English team names, `t` in UTC). Each side (home/away) has `table` (pos, w, l, gp, pf/pa per game), `season` (total/home/away:
  p, w, l, pf, pa per game), `last5` (d, vs, ha, sc from that team's side, r W/L, lg), and `h2h` (last meetings, from the
  home team's side). Read it with `git fetch --depth 1 origin apifootball && git show FETCH_HEAD:aps_kr.json`.
  Highlightly has no injuries or line-ups, so foreign-player and injury news still comes from WebSearch.

## R1118 — NBA 참고 (반반) 기록 제외 (owner 12/11 16:34 "기록에서 빼기")
- NBA posts may still carry the 참고 (반반) group, but the site leaves those picks out of every Claude record
  (today's tally, all-time, 🏀 농구 record) and shows them as "기록 제외". They need no 🔁 복기.
- Picks method is unchanged (Pinnacle + Claude + StatsHawk). KBL/WKBL 참고 follow R1111.

## R1472 🏀🏒 피나클 + 벳페어 together — trial, NBA and NHL games from 2027-01-01 (owner 12/31 23:49 "내일부터 시험삼아 피나클 벳페어 두 배당합쳐서 분석해봐 NBA NHL 부터")
- NBA 일반승: `p` = the slate's market chance, which is now Pinnacle 70% + Betfair 30% already mixed. Copy it as it is; never mix again. This replaces "Pinnacle first, Betfair next" of R1366 for this one market.
- NBA 핸디·언오버: Betfair does not price them. `p` stays Pinnacle's chance at Betman's line. Say nothing of Betfair there.
- `ovs` (R1358): name both prices in the 💹 배당 row and in `od`. `gap` 3+ → one search for the reason (late injury), ⚠ in the 🛡 row, as before.
- An NBA entry written before this (270001, games of 1/1) gets its 일반승 `p` from the new slate at the next line-up check; `pk` follows by the usual rule.
- NHL: the site mixes the two by itself (R1470, 7:3, the lower one when more than 5%p apart). In hockey texts "피나클 only" no longer holds: name Betfair too when its price is there.
