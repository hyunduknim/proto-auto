"""R804 실시간 중계 수집 (owner 11/6 "실시간 스코어 문자중계 · 고퀄리티하고 디테일하게").
One pass: reads the previous live.json, refreshes what is live, writes live.json.
  해외축구·K리그  ESPN once API-Football's paid plan is over (R1395); until then API-Football Pro  /fixtures?live=all (events included), only fixtures in af_soccer.json   every pass (60 s)
  NBA             ESPN scoreboard + summary plays (scoring plays, period ends)                              every pass
  KBL·WKBL / V리그 / KBO   API-Sports basketball / volleyball / baseball  /games?date=  (free plan, 100 a day each)
                  every 3 min while a Korean game is on, capped at 90 calls a day per sport (10 held back for games that run long, and a
                  stuck live game is re-asked by id every 10 min); the play-by-play text
                  is written from the score changes between passes.
Keys come from the environment only and are never printed."""
import json, os, re, sys, time, urllib.request, urllib.parse, datetime as dt

KEY = re.sub(r'[\s"\']', '', os.environ.get('K', ''))
NOW = time.time()
KST = dt.timezone(dt.timedelta(hours=9))
TODAY = dt.datetime.fromtimestamp(NOW, KST).strftime('%Y-%m-%d')
UTCDAY = dt.datetime.utcfromtimestamp(NOW).strftime('%Y-%m-%d')

def get(url, key=False, timeout=25):
    req = urllib.request.Request(url, headers={'accept': 'application/json', 'user-agent': 'proto-live/1.0', **({'x-apisports-key': KEY} if key else {})})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode('utf-8', 'replace'))

def load(p, d):
    try:
        return json.load(open(p, encoding='utf-8'))
    except Exception:
        return d

prev = load('prev/live.json', {})
G = {g['id']: g for g in prev.get('games', []) if isinstance(g, dict) and g.get('id')}
calls = prev.get('calls') if (prev.get('calls') or {}).get('day') == UTCDAY else {'day': UTCDAY}
last = prev.get('last') or {}
log = []

DAY0 = dt.datetime.fromtimestamp(NOW, KST).replace(hour=0, minute=0, second=0, microsecond=0).timestamp()
WEEKDAY = dt.datetime.fromtimestamp(NOW, KST).weekday()  # Mon=0 … Sat=5, Sun=6
# R822 (owner 11/7): 평일 = finished games stay until midnight; 토·일 (and the Monday morning after) = they stay until the owner says
# "초기화" (tools/live/reset_at.txt, fetched every pass), at most 3 days.
try:
    RESET = dt.datetime.fromisoformat(open('reset_at.txt').read().strip().replace('Z', '+00:00')).timestamp()
except Exception:
    RESET = 0
WEEKEND = WEEKDAY in (5, 6, 0)
def keep(g):
    fin_at = g.get('finAt', NOW)
    if g.get('fin'):
        if fin_at < RESET or NOW - fin_at > 3 * 86400:
            return False
        # R1328 (owner 12/26 09:40 "국내농구는 어제꺼 아님? 어제꺼는 삭제"): on weekends too, yesterday's games go — at 06:00, so a night's results can still be read
        if fin_at < DAY0 and (not WEEKEND or NOW >= DAY0 + 6 * 3600):
            return False
        return True
    if not g.get('live') and g.get('t', 0) / 1000 < min(DAY0, NOW - 8 * 3600):
        return False
    if g.get('live') and g.get('t', 0) / 1000 < RESET - 6 * 3600:
        return False
    # R883: a Korean game that has had no score update for 3 hours is not live any more (the final could not be fetched)
    if g.get('live') and g.get('src') == 'as' and g.get('up') and NOW - g['up'] / 1000 > 3 * 3600:
        return False
    if g.get('src') in ('espn', 'af') and g.get('preAt') and not g.get('live') and NOW - g['preAt'] / 1000 > 1800:
        return False  # R1332: nothing heard about a game that had not begun
    return NOW - g.get('t', NOW) / 1000 < 10 * 3600

# R1332 (형님 12/26 12:45 "곳 시작 카드 남기기"): a game past its time that the source still calls "not started" stays on the board, marked with
# preAt = when the source last said so. The page shows it as 곧 시작 and drops it when the source goes quiet.
def pre_espn(ev, pfx, sp, lg):
    gid = f"{pfx}{ev['id']}"; g = G.get(gid); c = ev['competitions'][0]
    t = int(dt.datetime.fromisoformat(ev['date'].replace('Z', '+00:00')).timestamp() * 1000)
    if g and (g.get('live') or g.get('fin') or g.get('hs') is not None): return
    if not g and not 0 <= NOW - t / 1000 <= 3 * 3600: return
    H = next(x for x in c['competitors'] if x['homeAway'] == 'home'); A = next(x for x in c['competitors'] if x['homeAway'] == 'away')
    G[gid] = {'id': gid, 'sp': sp, 'src': 'espn', 'lg': lg, 't': t, 'h': H['team']['displayName'], 'a': A['team']['displayName'], 'hs': None, 'as': None, 'live': False, 'fin': False, 'feed': [], 'preAt': int(NOW * 1000)}
def pre_gone(stt, gid):
    # postponed or called off before it began: no card
    if any(w in str(stt.get('name') or '').upper() for w in ('POSTPON', 'CANCEL')) and (G.get(gid) or {}).get('hs') is None:
        G.pop(gid, None); return True
    return False

def feed_add(g, line, kind='info', key=None, replace=False):
    f = g.setdefault('feed', [])
    k = key or line
    for x in f:
        if x.get('k') == k:
            if replace and x.get('x') != line:
                x['x'] = line; x['kind'] = kind
            return
    f.append({'at': int(NOW * 1000), 'k': k, 'x': line, 'kind': kind})
    del f[:-60]

def _nm(x):
    import re as _re, unicodedata as _u
    x = _u.normalize('NFKD', str(x or '')).encode('ascii', 'ignore').decode().lower()
    x = _re.sub(r'\b(fc|afc|cf|sc|ac|fk|sk|bk|club|de|the|cd|ud|sd|rc|vfb|vfl|tsg|bsc|1\.)\b', ' ', x)
    x = ' '.join(_re.sub(r'[^a-z0-9 ]', ' ', x).split())
    return {'qpr': 'queens park rangers', 'psg': 'paris saint germain', 'wolves': 'wolverhampton wanderers', 'spurs': 'tottenham hotspur', 'man utd': 'manchester united', 'man city': 'manchester city', 'nottm forest': 'nottingham forest', 'mk dons': 'milton keynes dons'}.get(x, x)
def _same(a, b):
    import difflib
    a, b = _nm(a), _nm(b)
    if not a or not b: return False
    if a in b or b in a: return True
    A, B = a.split(), b.split()
    if A[0] == B[0] and len(A[0]) >= 4 and (len(A) == 1 or len(B) == 1 or A[1][:3] == B[1][:3]): return True
    return difflib.SequenceMatcher(None, a, b).ratio() >= .82

# ---------------- 해외축구 · K리그 (API-Football) ----------------
af = load('af/af_soccer.json', {})
fx = {int(x['id']): x for x in af.get('fx', []) if x.get('id')}
# R811 (owner 11/7 "이시간이후 프로토 전경기 문자중계"): every live game in the leagues Betman lists, not only the ones in af_soccer.json
try:
    import ast as _ast
    _src = open('tools/apifootball/af_soccer.py', encoding='utf-8').read()
    LEAGUES = _ast.literal_eval(re.search(r'LEAGUES\s*=\s*(\{[^}]*\})', _src).group(1))
except Exception:
    LEAGUES = set()
LEAGUES |= {int(x.get('lgid')) for x in fx.values() if x.get('lgid')}
# R1395 (형님 12/29 08:13 "연장 안함 인제 유료 API는 한개로만 하는걸로"): API-Football's paid plan ends about 1/3. ESPN's public boards then carry the soccer
# 문자중계 by themselves: goals, cards, substitutions, VAR, corners, shots, possession. The switch is automatic (af_ok below) and goes back if the plan does.
# ESPN board -> [API-Football league id, the name API-Football gives it, country]; tools/apifootball/espn_soccer.py reads this table too.
ESPN_LG = {'eng.1': [39, 'Premier League', 'England'], 'eng.2': [40, 'Championship', 'England'], 'eng.3': [41, 'League One', 'England'], 'eng.4': [42, 'League Two', 'England'],
           'eng.fa': [45, 'FA Cup', 'England'], 'eng.league_cup': [48, 'League Cup', 'England'], 'esp.1': [140, 'La Liga', 'Spain'], 'esp.2': [141, 'Segunda División', 'Spain'],
           'esp.copa_del_rey': [143, 'Copa del Rey', 'Spain'], 'esp.super_cup': [556, 'Super Cup', 'Spain'], 'ger.1': [78, 'Bundesliga', 'Germany'], 'ger.2': [79, '2. Bundesliga', 'Germany'],
           'ger.dfb_pokal': [81, 'DFB Pokal', 'Germany'], 'ita.1': [135, 'Serie A', 'Italy'], 'ita.2': [136, 'Serie B', 'Italy'], 'ita.coppa_italia': [137, 'Coppa Italia', 'Italy'],
           'ita.super_cup': [547, 'Super Cup', 'Italy'], 'fra.1': [61, 'Ligue 1', 'France'], 'fra.2': [62, 'Ligue 2', 'France'], 'fra.coupe_de_france': [66, 'Coupe de France', 'France'],
           'ned.1': [88, 'Eredivisie', 'Netherlands'], 'ned.cup': [90, 'KNVB Beker', 'Netherlands'], 'por.1': [94, 'Primeira Liga', 'Portugal'], 'bel.1': [144, 'Jupiler Pro League', 'Belgium'],
           'sco.1': [179, 'Premiership', 'Scotland'], 'tur.1': [203, 'Süper Lig', 'Turkey'], 'gre.1': [197, 'Super League 1', 'Greece'], 'aut.1': [218, 'Bundesliga', 'Austria'],
           'sui.1': [207, 'Super League', 'Switzerland'], 'swe.1': [113, 'Allsvenskan', 'Sweden'], 'nor.1': [103, 'Eliteserien', 'Norway'], 'den.1': [119, 'Superliga', 'Denmark'],
           'usa.1': [253, 'Major League Soccer', 'USA'], 'usa.open': [257, 'US Open Cup', 'USA'], 'mex.1': [262, 'Liga MX', 'Mexico'], 'bra.1': [71, 'Serie A', 'Brazil'], 'arg.1': [128, 'Liga Profesional Argentina', 'Argentina'],
           'conmebol.libertadores': [13, 'CONMEBOL Libertadores', 'World'], 'conmebol.sudamericana': [11, 'CONMEBOL Sudamericana', 'World'], 'concacaf.champions': [16, 'CONCACAF Champions League', 'World'],
           'kor.1': [292, 'K League 1', 'South-Korea'], 'jpn.1': [98, 'J1 League', 'Japan'], 'aus.1': [188, 'A-League', 'Australia'], 'chn.1': [169, 'Super League', 'China'], 'ksa.1': [307, 'Pro League', 'Saudi-Arabia'],
           'afc.champions': [17, 'AFC Champions League Elite', 'World'], 'afc.cup': [18, 'AFC Champions League Two', 'World'],
           'uefa.champions': [2, 'UEFA Champions League', 'World'], 'uefa.europa': [3, 'UEFA Europa League', 'World'], 'uefa.europa.conf': [848, 'UEFA Conference League', 'World'],
           'uefa.nations': [5, 'UEFA Nations League', 'World'], 'fifa.world': [1, 'World Cup', 'World'], 'uefa.euro': [4, 'Euro Championship', 'World'], 'conmebol.america': [9, 'Copa America', 'World'],
           'fifa.worldq.uefa': [32, 'World Cup - Qualification Europe', 'World'], 'fifa.worldq.afc': [30, 'World Cup - Qualification Asia', 'World'], 'fifa.worldq.conmebol': [34, 'World Cup - Qualification South America', 'World'],
           'fifa.worldq.concacaf': [31, 'World Cup - Qualification CONCACAF', 'World'], 'fifa.worldq.caf': [29, 'World Cup - Qualification Africa', 'World'], 'fifa.friendly': [10, 'Friendlies', 'World']}
LGID_ES = {v[0]: k for k, v in ESPN_LG.items()}

win = [1] if KEY else []
EVK = {'Goal': 'goal', 'Card': 'card', 'subst': 'sub', 'Var': 'var'}
def ev_line(e, g):
    m = (e.get('time') or {}).get('elapsed'); ex = (e.get('time') or {}).get('extra')
    mm = f"{m}'" + (f"+{ex}" if ex else '')
    p = (e.get('player') or {}).get('name') or ''
    a = (e.get('assist') or {}).get('name') or ''
    tn = (e.get('team') or {}).get('name') or ''
    side = '홈' if (e.get('team') or {}).get('id') == g.get('hid') else '원정'
    t, d = e.get('type'), e.get('detail') or ''
    if t == 'Goal':
        if 'Missed' in d:
            return mm + f' ❌ 페널티 실축 · {p} ({tn})', 'miss'
        tag = ' (페널티)' if 'Penalty' in d else ' (자책골)' if 'Own' in d else ''
        return mm + f' ⚽ 골! {p}{tag}' + (f' · 도움 {a}' if a else '') + f' ({tn})', 'goal'
    if t == 'Card':
        return mm + (' 🟥 퇴장 ' if 'Red' in d else ' 🟨 경고 ') + f'{p} ({tn})', 'red' if 'Red' in d else 'card'
    if t == 'subst':
        return mm + f' 🔁 교체 {a} ↔ {p} ({tn})', 'sub'
    if t == 'Var':
        return mm + f' 📺 VAR · {d} ({tn})', 'var'
    return None, None
# R860 (owner 11/10 "모든 종목 다 선수별로 득점나오게"): soccer goal scorers per team, from API-Football events or ESPN details
def sc_af(g, evs):
    sc = {'h': [], 'a': []}
    for e in evs or []:
        if e.get('type') != 'Goal' or 'Missed' in (e.get('detail') or ''):
            continue
        nm = (e.get('player') or {}).get('name') or ''
        if not nm: continue
        d = e.get('detail') or ''; own = 'Own' in d
        side = 'h' if (e.get('team') or {}).get('id') == g.get('hid') else 'a'  # the goal counts for this team
        m = (e.get('time') or {}).get('elapsed'); ex = (e.get('time') or {}).get('extra')
        sc[side].append([f"{m}'" + (f"+{ex}" if ex else ''), nm, 'PK' if 'Penalty' in d else '자책' if own else ''])
    if sc['h'] or sc['a']: g['sc'] = sc
def sc_espn(g, ev, hc):
    try:
        sc = {'h': [], 'a': []}
        for d in ((ev.get('competitions') or [{}])[0]).get('details') or []:
            if not d.get('scoringPlay'): continue
            ath = (d.get('athletesInvolved') or [{}])[0]; nm = ath.get('shortName') or ath.get('displayName') or ''
            if not nm: continue
            own = bool(d.get('ownGoal')); side = 'h' if str((d.get('team') or {}).get('id')) == str(hc['team'].get('id')) else 'a'
            sc[side].append([(d.get('clock') or {}).get('displayValue') or '', nm, 'PK' if d.get('penaltyKick') else '자책' if own else ''])
        if sc['h'] or sc['a']: g['sc'] = sc
    except Exception as e:
        log.append('espn sc ' + str(e)[:50])
# R1120 (owner 12/11 16:19 "실시간문자중계 딜레이가 너무 느린것같다 … 바로바로 나오게"): the loop now runs every 15 s. ESPN (NBA, NHL)
# is read every pass. API-Football's live list is read every 15 s while a soccer game is on (30 s or 60 s when the day's
# quota is tighter; 60 s when nothing is on). The quota comes from /status, which API-Football does not count.
AF_DOWN = bool(prev.get('afdown'))
AFQ = prev.get('afq') if (prev.get('afq') or {}).get('day') == UTCDAY else {}
if KEY and NOW - (AFQ or {}).get('at', 0) >= 600:
    try:
        _r = ((get('https://v3.football.api-sports.io/status', key=True, timeout=10) or {}).get('response') or {})
        _r = (_r.get('requests') or {}) if isinstance(_r, dict) else {}
        AFQ = {'day': UTCDAY, 'at': int(NOW), 'cur': int(_r.get('current') or 0), 'lim': int(_r.get('limit_day') or 0), 'fb0': calls.get('fb', 0)}
    except Exception as e:
        AFQ = {**(AFQ or {}), 'day': UTCDAY, 'at': int(NOW)}
        log.append('af status ' + str(e)[:60])
# R1395: the free plan (100 calls a day) cannot follow a game every 15 s, so it is not used for soccer at all; an error or three failed reads in a row
# also hands over to ESPN, and API-Football is then only tried again every 10 minutes.
AF_PAID = not (AFQ or {}).get('lim') or int(AFQ['lim']) >= 1000
if not KEY or not AF_PAID:
    AF_DOWN = True
def af_gap():
    hot = any(g.get('sp') == '축구' and g.get('live') for g in G.values()) or any(-600 <= NOW - x.get('t', 0) / 1000 <= 150 * 60 for x in fx.values())
    if not hot:
        return 60
    lim = (AFQ or {}).get('lim') or 0
    if not lim:
        return 30 if calls.get('fb', 0) < 3000 else 60
    used = AFQ.get('cur', 0) + calls.get('fb', 0) - AFQ.get('fb0', 0)
    left = lim - used - 1500  # kept for the fixtures/line-up loop and finals
    secs = 86400 - (NOW % 86400)  # until the quota resets (00:00 UTC)
    return 15 if left >= secs / 15 else 30 if left >= secs / 30 else 60
if win and KEY and AF_PAID and NOW - last.get('fb', 0) >= (600 if AF_DOWN else af_gap()) - 4:
    last['fb'] = NOW
    try:
        j = get('https://v3.football.api-sports.io/fixtures?live=all', key=True)
        AF_DOWN = bool(j.get('errors'))  # R840c: daily limit reached → ESPN takes over below
        last['fbbad'] = 0
        calls['fb'] = calls.get('fb', 0) + 1
        live_ids = set()
        for it in j.get('response', []):
            fid = it['fixture']['id']
            if fid not in fx and it['league']['id'] not in LEAGUES:
                continue
            live_ids.add(fid)
            if any(o.get('via') == 'espn' and str(o.get('id')).startswith('es') and abs(o.get('t', 0) - int(it['fixture']['timestamp']) * 1000) < 3600e3 and _same(o.get('h'), it['teams']['home']['name']) and _same(o.get('a'), it['teams']['away']['name']) for o in G.values()):
                continue  # R1395: already followed on ESPN since before API-Football came back
            x = fx.get(fid) or {'t': int(it['fixture']['timestamp']) * 1000}; st = it['fixture']['status']
            gid = f'fb{fid}'
            g = G.get(gid) or {'id': gid, 'sp': '축구', 'src': 'af', 'af': fid, 't': x['t'], 'lg': it['league']['name'], 'h': it['teams']['home']['name'], 'a': it['teams']['away']['name'], 'hid': it['teams']['home']['id'], 'aid': it['teams']['away']['id']}
            hs, as_ = it['goals']['home'] or 0, it['goals']['away'] or 0
            g.update({'hs': hs, 'as': as_, 'st': st.get('short'), 'clock': (f"{st.get('elapsed')}'" + (f"+{st['extra']}" if st.get('extra') else '')) if st.get('elapsed') is not None else '', 'stx': {'1H': '전반', 'HT': '하프타임', '2H': '후반', 'ET': '연장', 'BT': '연장 휴식', 'P': '승부차기', 'LIVE': '진행 중', 'INT': '중단', 'SUSP': '중단'}.get(st.get('short'), st.get('long')), 'live': True, 'fin': False, 'up': int(NOW * 1000)}); g.pop('via', None)
            ht = (it.get('score') or {}).get('halftime') or {}
            g['per'] = [[ht.get('home'), ht.get('away')]] if ht.get('home') is not None else []
            # R821: one line per event, keyed by its order among events of that type (the API fills in player/assist later)
            if it.get('events'):
                g['feed'] = [x for x in g.get('feed', []) if not str(x.get('k', '')).startswith(('[', 'es'))]
            _n = {}
            for e in it.get('events') or []:
                line, kind = ev_line(e, g)
                _n[e.get('type')] = _n.get(e.get('type'), 0) + 1
                if line:
                    feed_add(g, line, kind, key=f"ev-{e.get('type')}-{_n[e.get('type')]}", replace=True)
            if it.get('events'): sc_af(g, it['events'])
            if st.get('short') == 'HT':
                feed_add(g, f'⏸ 전반 종료 {hs}:{as_}', 'period', key='HT')
            G[gid] = g
        # R1332: Betman games past their time that are not in the live list — one call for up to 20 of them, every 2.5 min: still "not started"?
        late = [fid for fid, x in fx.items() if 60 <= NOW - x.get('t', 0) / 1000 <= 3 * 3600 and fid not in live_ids and not (G.get(f'fb{fid}') or {}).get('live') and not (G.get(f'fb{fid}') or {}).get('fin')][:20]
        if late and not AF_DOWN and NOW - last.get('fbpre', 0) >= 146:
            last['fbpre'] = NOW
            try:
                r = get('https://v3.football.api-sports.io/fixtures?ids=' + '-'.join(map(str, late)), key=True); calls['fb'] = calls.get('fb', 0) + 1
                for it in r.get('response') or []:
                    fid = it['fixture']['id']; gid = f'fb{fid}'; s_ = it['fixture']['status'].get('short')
                    if s_ in ('NS', 'TBD'):
                        G[gid] = {'id': gid, 'sp': '축구', 'src': 'af', 'af': fid, 't': (fx.get(fid) or {}).get('t') or int(it['fixture']['timestamp']) * 1000, 'lg': it['league']['name'], 'h': it['teams']['home']['name'], 'a': it['teams']['away']['name'], 'hid': it['teams']['home']['id'], 'aid': it['teams']['away']['id'], 'hs': None, 'as': None, 'live': False, 'fin': False, 'feed': [], 'preAt': int(NOW * 1000)}
                    elif s_ in ('PST', 'CANC', 'ABD', 'AWD', 'WO'):
                        G.pop(gid, None)
            except Exception as e:
                log.append('fb pre ' + str(e)[:80])
        stat_n = 0
        # corners / cards / shots every 3 min (owner: "옐로카드 레드카드 · 코너킥 표시")
        for gid, g in G.items():
            if g.get('sp') != '축구' or not g.get('live') or not str(gid).startswith('fb') or g.get('af') not in live_ids or NOW - g.get('_statAt', 0) < 290:  # R840: every 5 min (daily API limit)
                continue
            if stat_n >= 3:  # R840: at most 3 statistics calls a pass (the 7,500/day limit was hit on 11/7)
                continue
            stat_n += 1
            try:
                r = get(f"https://v3.football.api-sports.io/fixtures/statistics?fixture={g['af']}", key=True)
                calls['fb'] = calls.get('fb', 0) + 1; g['_statAt'] = NOW
                T = {}
                for side in r.get('response') or []:
                    k = 'h' if side['team']['id'] == g.get('hid') else 'a'
                    for x in side.get('statistics') or []:
                        T.setdefault(x['type'], {})[k] = x.get('value')
                v = lambda t: [int(T.get(t, {}).get('h') or 0), int(T.get(t, {}).get('a') or 0)]
                old = g.get('stat') or {}
                st2 = {'cor': v('Corner Kicks'), 'yc': v('Yellow Cards'), 'rc': v('Red Cards'), 'sot': v('Shots on Goal'), 'sh': v('Total Shots'), 'pos': [str(T.get('Ball Possession', {}).get('h') or ''), str(T.get('Ball Possession', {}).get('a') or '')]}
                oc = old.get('cor') or [0, 0]
                for i, nm in ((0, g['h']), (1, g['a'])):
                    if st2['cor'][i] > oc[i] and old:
                        feed_add(g, f"{g.get('clock','')} 🚩 코너킥 {nm} (+{st2['cor'][i]-oc[i]}) · 코너 누적 {st2['cor'][0]}:{st2['cor'][1]}", 'corner', key=f"cor{i}-{st2['cor'][i]}")
                g['stat'] = st2
            except Exception as e:
                log.append('fb stat ' + str(e)[:80])
        # tracked games that left the live list → fetch the final once
        for gid, g in list(G.items()):
            if g.get('sp') == '축구' and g.get('live') and g.get('af') and str(gid).startswith('fb') and g.get('af') not in live_ids and not AF_DOWN:
                try:
                    r = get(f"https://v3.football.api-sports.io/fixtures?id={g['af']}", key=True)
                    calls['fb'] = calls.get('fb', 0) + 1
                    it = (r.get('response') or [None])[0]
                    if it:
                        st = it['fixture']['status']['short']
                        g['hs'], g['as'] = it['goals']['home'] or 0, it['goals']['away'] or 0
                        # R821: one line per event, keyed by its order among events of that type (the API fills in player/assist later)
                        if it.get('events'):
                            g['feed'] = [x for x in g.get('feed', []) if not str(x.get('k', '')).startswith(('[', 'es'))]
                        _n = {}
                        for e in it.get('events') or []:
                            line, kind = ev_line(e, g)
                            _n[e.get('type')] = _n.get(e.get('type'), 0) + 1
                            if line:
                                feed_add(g, line, kind, key=f"ev-{e.get('type')}-{_n[e.get('type')]}", replace=True)
                        if it.get('events'): sc_af(g, it['events'])
                        if st in ('FT', 'AET', 'PEN'):
                            g.update({'live': False, 'fin': True, 'finAt': NOW, 'st': st, 'stx': '경기 종료', 'clock': ''})
                            feed_add(g, f"🏁 경기 종료 {g['hs']}:{g['as']}", 'end', key='FT')
                except Exception as e:
                    log.append('fb final ' + str(e)[:80])
    except Exception as e:
        log.append('fb ' + str(e)[:120])
        last['fbbad'] = last.get('fbbad', 0) + 1
        if last['fbbad'] >= 3: AF_DOWN = True

# ---------------- 해외축구 · K리그 (ESPN) ----------------
# R840 (owner 11/8 02:06 "문자중계 자꾸 씽크가 안맞나 경기종료 된경기가 아직도 진행중") · R1395: whenever API-Football is not answering, not paid or
# has no key, every soccer game Betman lists comes from ESPN's public boards — score, clock and the final whistle from the board (every pass), the
# 문자중계 (goals, cards, substitutions, VAR, corners) and the numbers from the game page (soc_espn, read with the picture below).
def es_clock(w):
    return re.sub(r"'\+(\d+)'$", r"'+\1", str(w or ''))
def es_team(ev):
    cs = ((ev.get('competitions') or [{}])[0]).get('competitors') or []
    return next((c for c in cs if c.get('homeAway') == 'home'), None), next((c for c in cs if c.get('homeAway') == 'away'), None)
def soc_espn(g, sm):
    """the 문자중계 written again from ESPN's own event list, in match order, each line with the time it happened"""
    cs = (((sm.get('header') or {}).get('competitions') or [{}])[0]).get('competitors') or []
    hc = next((c for c in cs if c.get('homeAway') == 'home'), None); ac = next((c for c in cs if c.get('homeAway') == 'away'), None)
    if not hc or not ac: return
    hid = str((hc.get('team') or {}).get('id') or hc.get('id')); hn = (hc.get('team') or {}).get('displayName')
    P = {}
    for p in [c.get('play') or {} for c in sm.get('commentary') or []] + list(sm.get('keyEvents') or []):  # the key events have the fuller record, so they win
        if p.get('id') and (p.get('type') or {}).get('type'): P[str(p['id'])] = {**P.get(str(p['id']), {}), **p}
    side = lambda p: 0 if str((p.get('team') or {}).get('id') or '') == hid or (p.get('team') or {}).get('displayName') == hn else 1
    per = lambda p: int((p.get('period') or {}).get('number') or 0)
    L, sc, cor, gl, seen, pk = [], {'h': [], 'a': []}, [0, 0], [0, 0], set(), [0, 0]
    for p in sorted(P.values(), key=lambda p: (per(p), float((p.get('clock') or {}).get('value') or 0), _ms(p.get('wallclock')) or 0, int(p['id']) if str(p['id']).isdigit() else 0)):
        t = p['type']['type']; m = es_clock((p.get('clock') or {}).get('displayValue')); i = side(p); tn = g['h'] if i == 0 else g['a']
        who = [((x.get('athlete') or {}).get('displayName') or '') for x in p.get('participants') or []] + ['', '']; tx = str(p.get('text') or ''); ln = kd = None
        shoot = bool(p.get('shootout')) or per(p) >= 5
        if p.get('scoringPlay') and p.get('team') and ('goal' in t or t == 'penalty---scored' or 'scored' in t):
            own = 'own' in t; pen = 'penalty' in t or 'penalty' in str((p.get('type') or {}).get('text') or '').lower()
            if shoot:
                pk[i] += 1; ln, kd = f'🥅 승부차기 성공 · {who[0]} ({tn})', 'goal'
            else:
                gl[i] += 1; sc['ha'[i]].append([m, who[0], 'PK' if pen else '자책' if own else ''])
                ln, kd = f'{m} ⚽ 골! {who[0]}' + (' (페널티)' if pen else ' (자책골)' if own else '') + (f' · 도움 {who[1]}' if who[1] and not own and not pen else '') + f' ({tn}) · {gl[0]}:{gl[1]}', 'goal'
        elif t.startswith('penalty') and ('miss' in t or 'saved' in t):
            ln, kd = ('🥅 승부차기 실축 · ' if shoot else f'{m} ❌ 페널티 실축 · ') + f'{who[0]} ({tn})', 'miss'
        elif 'red' in t and 'card' in t:
            ln, kd = f'{m} 🟥 퇴장 {who[0]} ({tn})', 'red'
        elif 'yellow' in t and 'card' in t:
            ln, kd = f'{m} 🟨 경고 {who[0]} ({tn})', 'card'
        elif t == 'substitution':
            ln, kd = f'{m} 🔁 교체 {who[0]} ↔ {who[1]} ({tn})', 'sub'
        elif t.startswith('var') or 'video' in t:
            ln, kd = f'{m} 📺 VAR 판독' + (f' ({tn})' if p.get('team') else ''), 'var'
        elif t == 'corner-awarded':
            cor[i] += 1; ln, kd = f'{m} 🚩 코너킥 {tn} · 코너 누적 {cor[0]}:{cor[1]}', 'corner'
        elif t == 'halftime':
            ln, kd = f'⏸ 전반 종료 {gl[0]}:{gl[1]}', 'period'
        elif t == 'start-2nd-half':
            ln, kd = '▶ 후반 시작', 'period'
        elif t.startswith('start-') and per(p) in (3, 4) and 'delay' not in t:
            ln, kd = '▶ 연장 ' + ('전반' if per(p) == 3 else '후반') + ' 시작', 'period'
        if not ln or ln in seen: continue
        seen.add(ln); L.append({'at': _ms(p.get('wallclock')) or int(NOW * 1000), 'k': 'es' + str(p['id']), 'x': ln, 'kind': kd})
    if L:
        end = [x for x in g.get('feed') or [] if x.get('k') == 'FT']
        g['feed'] = L[-59:] + end
    if sc['h'] or sc['a']: g['sc'] = sc
    ls = [[z.get('displayValue') for z in c.get('linescores') or []] for c in (hc, ac)]
    if g.get('stx') not in ('전반',) and ls[0] and ls[1]:
        try: g['per'] = [[int(ls[0][0]), int(ls[1][0])]]
        except Exception: pass
    T = {}
    for tm in (sm.get('boxscore') or {}).get('teams') or []:
        i = 0 if str((tm.get('team') or {}).get('id')) == hid else 1
        for z in tm.get('statistics') or []:
            try: T.setdefault(z.get('name'), [0, 0])[i] = float(z.get('displayValue') or 0)
            except Exception: pass
    if T:
        v = lambda n: [int(x) for x in T.get(n, [0, 0])]; o = T.get('possessionPct')
        g['stat'] = {'cor': v('wonCorners'), 'yc': v('yellowCards'), 'rc': v('redCards'), 'sot': v('shotsOnTarget'), 'sh': v('totalShots'), 'pos': [f'{round(x)}%' for x in o] if o and sum(o) > 0 else ['', '']}
def soc_board(code, ev):
    """one game of a scoreboard applied to the board: score, clock, half, final whistle"""
    stt = (ev.get('status') or {}).get('type') or {}; hc, ac = es_team(ev); eid = str(ev.get('id') or '')
    if not hc or not ac or not eid: return
    t = int(dt.datetime.fromisoformat(ev['date'].replace('Z', '+00:00')).timestamp() * 1000); gid = 'es' + eid; hn, an = hc['team'].get('displayName'), ac['team'].get('displayName')
    g = G.get(gid) or next((x for x in G.values() if x.get('sp') == '축구' and ((x.get('_es') or [0, ''])[1] == eid or (not x.get('_es') and abs(x.get('t', 0) - t) < 3 * 3600e3 and _same(x.get('h'), hn) and _same(x.get('a'), an)))), None)
    if not AF_DOWN and not any(g is x for x in stale): return  # API-Football is fine: only the games it went quiet on
    nm = str(stt.get('name') or '').upper()
    if stt.get('state') == 'pre' or any(w in nm for w in ('POSTPON', 'CANCEL', 'ABANDON')):
        if any(w in nm for w in ('POSTPON', 'CANCEL', 'ABANDON')):
            if g and g.get('hs') is None: G.pop(g['id'], None)
            elif g and g.get('live'): g.update({'live': False, 'fin': True, 'finAt': NOW, 'stx': '경기 중단', 'clock': '', 'st': 'ABD', 'via': 'espn'})
            return
        if g: g['preAt'] = int(NOW * 1000) if g.get('hs') is None else g.get('preAt')
        else:
            pre_espn(ev, 'es', '축구', ESPN_LG[code][1])
            if gid in G: G[gid].update({'src': 'af', 'af': int(eid), 'via': 'espn', '_es': [code, eid]})
        return
    if not g:
        if NOW * 1000 - t > 200 * 60000 or stt.get('completed'): return  # over before we looked: no card for it
        g = {'id': gid, 'sp': '축구', 'src': 'af', 'af': int(eid), 't': t, 'lg': ESPN_LG[code][1], 'h': hn, 'a': an}
    if g.get('fin'): return
    g['_es'] = [code, eid]; hs, as_ = int(hc.get('score') or 0), int(ac.get('score') or 0); q = int((ev.get('status') or {}).get('period') or 0)
    if g.get('hs') is not None and hs + as_ > (g.get('hs') or 0) + (g.get('as') or 0):  # shown at once; the full line (minute, scorer) takes its place a few seconds later
        feed_add(g, f'⚽ 득점 {hs}:{as_}', 'goal', key=f'espn-{hs}-{as_}')
    sc_espn(g, ev, hc)
    g.update({'hs': hs, 'as': as_, 'up': int(NOW * 1000), 'via': 'espn'}); g.pop('preAt', None)
    if stt.get('state') == 'post' or stt.get('completed'):
        # st 'FT' = decided in 90 minutes; the site grades from it (R964), so extra time and penalties keep their own mark
        g.update({'live': False, 'fin': True, 'finAt': NOW, 'stx': '경기 종료', 'clock': '', 'st': 'FT' if nm == 'STATUS_FULL_TIME' and q <= 2 else 'PEN' if 'PEN' in nm else 'AET'})
        feed_add(g, f'🏁 경기 종료 {hs}:{as_}', 'end', key='FT')
    else:
        ht = nm == 'STATUS_HALFTIME'
        g.update({'live': True, 'fin': False, 'st': 'HT' if ht else {1: '1H', 2: '2H', 5: 'P'}.get(q, 'ET'), 'clock': '' if ht or q >= 5 else es_clock((ev.get('status') or {}).get('displayClock')),
                  'stx': '하프타임' if ht else '중단' if any(w in nm for w in ('DELAY', 'SUSPEND')) else {1: '전반', 2: '후반', 5: '승부차기'}.get(q, '연장' if q else '진행 중')})
    G[g['id']] = g
try:
    stale = [g for g in G.values() if g.get('sp') == '축구' and g.get('live') and not g.get('fin') and NOW * 1000 - (g.get('up') or 0) > 4 * 60 * 1000]
    if AF_DOWN or stale:
        from concurrent.futures import ThreadPoolExecutor
        codes = set()
        for g in (G.values() if AF_DOWN else stale):
            if g.get('sp') != '축구' or g.get('fin'): continue
            c = (g.get('_es') or [None])[0] or LGID_ES.get((fx.get(g.get('af')) or {}).get('lgid'))
            codes |= {c} if c else {k for k, v in ESPN_LG.items() if v[1] == g.get('lg')}
        if AF_DOWN:
            codes |= {LGID_ES.get(x.get('lgid')) for x in fx.values() if -300 <= NOW - x.get('t', 0) / 1000 <= 200 * 60}
            # every board now and then, so a game missing from the fixture list is found too: every 10 min, every 2 min while that list is old or empty
            try: old = NOW - dt.datetime.fromisoformat(str(af.get('at')).replace('Z', '+00:00')).timestamp() > 3 * 3600 or not fx
            except Exception: old = True
            if NOW - last.get('essweep', 0) >= (120 if old else 600):
                last['essweep'] = NOW; codes |= set(ESPN_LG)
        codes = sorted(c for c in codes if c in ESPN_LG)
        ks = [(c, d) for c in codes for d in sorted({dt.datetime.utcfromtimestamp(NOW - h * 3600).strftime('%Y%m%d') for h in (8, 0)})]
        def _bd1(a):
            for _ in range(2):
                try: return a[0], get(f'https://site.api.espn.com/apis/site/v2/sports/soccer/{a[0]}/scoreboard?dates={a[1]}', timeout=10).get('events') or []
                except Exception as e: err = str(e)
            log.append('espn soc ' + a[0] + ' ' + err[:40]); return a[0], []
        if ks:
            with ThreadPoolExecutor(10) as ex: got = list(ex.map(_bd1, ks))
            done = set()
            for code, evs in got:
                for ev in evs:
                    if ev.get('id') in done: continue
                    done.add(ev.get('id'))
                    try: soc_board(code, ev)
                    except Exception as e: log.append('espn board ' + str(e)[:60])
    for g in G.values():
        if g.get('sp') != '축구' or not g.get('live'): continue
        old = NOW * 1000 - (g.get('up') or 0)
        # R1395: an old score is never shown as if it were now
        if old > 5 * 60 * 1000: g.update({'stx': '새 점수 기다리는 중', 'clock': ''})
        # nothing at all for 40 min and well past full time → close it, saying the score could not be confirmed
        if old > 40 * 60 * 1000 and NOW * 1000 - g.get('t', 0) > 135 * 60 * 1000:
            g.update({'live': False, 'fin': True, 'finAt': NOW, 'stx': '경기 종료 (최종 점수 확인 중)', 'clock': ''})
except Exception as e:
    log.append('espn soc ' + str(e)[:120])


# ---------------- R1319 그래픽 중계 (형님 12/26 07:50 "고퀄리티로 만들어봐" · "축구 농구 배구 하키 다 해봐") ----------------
# g['gx'] = where things happened, taken from ESPN's public play lists. Home always attacks to the right on the site.
def core_plays(lg, eid, sm):
    # R1324 (형님 12/26 08:48 "그래픽이 점수보다 딜레이가 조금 늦네"): ESPN's core list gets a play some 15-30 s before the summary does,
    # together with the scoreboard. Measured 12/26 08:53: board 79:74, summary 79:72, core 79:74.
    old = sm.get('plays') or []
    try:
        j = get(f'https://sports.core.api.espn.com/v2/sports/{lg}/events/{eid}/competitions/{eid}/plays?limit=1000&_={int(time.time() * 1000)}', timeout=10)
        it = j.get('items') or []
        if int(j.get('pageCount') or 1) > 1 or len(it) < len(old): return old
        known = {str(p.get('id')): p for p in old}
        for p in it:
            q = known.get(str(p.get('id'))) or {}
            m = re.search(r'/teams/(\d+)', str((p.get('team') or {}).get('$ref') or ''))
            if m: p['team'] = {'id': m.group(1)}
            p['participants'] = q.get('participants') or []
            if not p.get('text'): p['text'] = q.get('text') or ''
        sm['_core'] = len(it)  # R1330: how many plays this copy holds, so the page can read on from there
        return it
    except Exception as e:
        log.append('core ' + str(e)[:50]); return old
# R1333 (형님 12/26 12:51 "쿼터 점수가 늦다"): ESPN's quarter scores (linescores) change later than the score in the same answer. Quarters that are over
# are taken from the play list, and the quarter being played is always the total minus the quarters before it.
def per_plays(plays, q, per):
    top = {}
    for p in plays or []:
        n = int((p.get('period') or {}).get('number') or 0)
        if n and p.get('homeScore') is not None:
            a = top.setdefault(n, [0, 0]); a[0] = max(a[0], int(p.get('homeScore') or 0)); a[1] = max(a[1], int(p.get('awayScore') or 0))
    q = max([int(q or 0), len(per or [])] + list(top))
    if not top or set(range(1, max(top) + 1)) - set(top): return per
    out, last = [], [0, 0]
    for n in range(1, q + 1):
        c = top.get(n, last); c = [max(c[0], last[0]), max(c[1], last[1])]; out.append([c[0] - last[0], c[1] - last[1]]); last = c
    return out
def per_fix(g):
    P = g.get('per')
    if not g.get('live') or g.get('sp') not in ('농구', '하키') or g.get('hs') is None or not P or any(x is None or len(x) < 2 or x[0] is None or x[1] is None for x in P): return
    for i, k in ((0, 'hs'), (1, 'as')):
        v = int(P[-1][i]) + int(g[k]) - sum(int(x[i]) for x in P)
        if v >= 0: P[-1][i] = v
def _nid(L, n):
    n = str(n or '')
    if n not in L: L.append(n)
    return L.index(n)
def gx_nba(sm, hid):
    s, m, ft, nm, last = [], [], [[0, 0], [0, 0]], [], None
    LL = []  # R1325: the last scenes in order, so the page can play each of them
    tw, fq = [[0, 0, 0, 0], [0, 0, 0, 0]], []  # R1323: 2점 넣음·쏨, 3점 넣음·쏨 per team (every shot, also those without a position); free throws by quarter
    for p in sm.get('plays') or []:
        q = int((p.get('period') or {}).get('number') or 0); c = str((p.get('clock') or {}).get('displayValue') or '0')
        try: left = int(c.split(':')[0]) * 60 + float(c.split(':')[1]) if ':' in c else float(c)
        except Exception: left = 0
        el = int((q - 1) * 720 + 720 - left) if q <= 4 else int(2880 + (q - 5) * 300 + 300 - left)
        if p.get('scoringPlay'): m.append([el, int(p.get('homeScore') or 0), int(p.get('awayScore') or 0)])
        if not p.get('shootingPlay'): continue
        side = 0 if str((p.get('team') or {}).get('id')) == str(hid) else 1
        ok = 1 if p.get('scoringPlay') else 0; pts = int(p.get('pointsAttempted') or p.get('scoreValue') or 0); t = p.get('text') or ''
        if pts == 1 or 'free throw' in t:
            ft[side][1] += 1; ft[side][0] += ok; fq.append([side, ok, q])
            n = re.search(r'free throw (?:technical )?(\d) of (\d)', t)
            last = {'id': str(p.get('id')), 's': side, 'k': '자유투' + (f' {n.group(2)}개 중 {n.group(1)}번째' if n and n.group(2) != '1' else ''), 'ok': ok, 'p': 1, 'n': re.split(r' (?:makes|misses) ', t)[0], 'q': q, 'c': c, 'b': 0, 'x': 25, 'y': 13.75, 'f': 1, 'h': int(p.get('homeScore') or 0), 'a': int(p.get('awayScore') or 0)}; LL.append(last)
            continue
        i3 = 2 if pts == 3 else 0
        tw[side][i3 + 1] += 1; tw[side][i3] += ok
        b = re.search(r"blocks (.+?)\s*'s ", t); who = b.group(1) if b else re.split(r' (?:makes|misses) ', t)[0]
        x, y = (p.get('coordinate') or {}).get('x'), (p.get('coordinate') or {}).get('y')
        if x is None or not (-5 <= x <= 55 and -6 <= y <= 90): continue
        hh, aa = int(p.get('homeScore') or 0), int(p.get('awayScore') or 0)  # R1333: the score right after this play
        k = '덩크' if 'dunk' in t else '레이업' if 'layup' in t else '3점슛' if pts == 3 else '훅슛' if 'hook' in t else '2점슛'
        s.append([x, y, side, ok, pts, q, _nid(nm, who)])
        last = {'id': str(p.get('id')), 's': side, 'k': k, 'ok': ok, 'p': pts, 'n': who, 'q': q, 'c': c, 'b': 1 if b else 0, 'x': x, 'y': y, 'h': hh, 'a': aa}; LL.append(last)
    return {'k': 'nba', 'L': [v for i, v in enumerate(LL) if i >= len(LL) - 6 or i in (max([j for j, z in enumerate(LL) if z.get('f')] or [-1]), max([j for j, z in enumerate(LL) if z['ok'] and not z.get('f')] or [-1]))], 's': s, 'm': m, 'ft': ft, 't': tw, 'fq': fq, 'nm': nm, 'l': last} if s else None
def gx_nhl(sm, hid):
    TY = {'Goal': 'G', 'Shot': 'S', 'Missed': 'M', 'Blocked': 'B'}
    P = [p for p in sm.get('plays') or [] if (p.get('type') or {}).get('text') in TY and int((p.get('period') or {}).get('number') or 0) <= 4 and (p.get('coordinate') or {}).get('x') is not None]
    # a blocked shot is filed under the team that blocked it, so its side is turned round
    side = lambda p: (0 if str((p.get('team') or {}).get('id')) == str(hid) else 1) ^ (1 if (p.get('type') or {}).get('text') == 'Blocked' else 0)
    dirn = {}
    for p in P:
        q = p['period']['number']; x = p['coordinate']['x']
        if abs(x) > 25: dirn[q] = dirn.get(q, 0) + (1 if x > 0 else -1) * (1 if side(p) == 0 else -1)
    s, nm, last, ct = [], [], None, {'hit': [0, 0], 'fo': [0, 0], 'pen': [0, 0]}
    for p in sm.get('plays') or []:
        t = (p.get('type') or {}).get('text')
        if t == 'Hit': ct['hit'][side(p)] += 1
        elif t == 'Face Off': ct['fo'][side(p)] += 1
    for p in P:
        q = p['period']['number']; f = 1 if dirn.get(q, 0) >= 0 else -1; c = str((p.get('clock') or {}).get('displayValue') or '0:00')
        try: el = (q - 1) * 1200 + int(c.split(':')[0]) * 60 + int(c.split(':')[1])
        except Exception: el = (q - 1) * 1200
        a = [z for z in p.get('participants') or [] if z.get('type') in ('scorer', 'shooter')] or (p.get('participants') or [])
        who = ((a[0].get('athlete') or {}).get('displayName') if a else '') or ''
        if not who: who = re.split(r' (?:Goal|Snap|Wrist|Slap|Backhand|Tip|Deflected|Wrap|Batted|Poke|Between|Cradle|Shot)\b', p.get('text') or '')[0]
        if ' shot blocked by ' in (p.get('text') or ''): who = p['text'].split(' shot blocked by ')[0]
        k = TY[p['type']['text']]; x, y = p['coordinate']['x'] * f, p['coordinate']['y'] * f
        s.append([x, y, side(p), k, q, el, _nid(nm, who)])
        last = {'id': str(p.get('id')), 's': side(p), 'k': k, 'n': who, 'q': q, 'c': c, 'x': x, 'y': y}
    return {'k': 'nhl', 's': s, 'nm': nm, 'l': last, 'ct': ct, 'dir': {str(q): (1 if v >= 0 else -1) for q, v in dirn.items()}} if s else None
# R1335 (형님 12/26 14:22 "작전타임 이런것도 넣어주지 / 계속 공만 보게되네"): the last plays as they are, so the page can show a time-out, a break, a review,
# a substitution, a foul or a penalty, and see when play goes on: [id, type, side (0 home, 1 away, -1 none), text, period, clock, time]
def _ms(w):
    try: return int(dt.datetime.fromisoformat(str(w).replace('Z', '+00:00')).timestamp() * 1000)
    except Exception: return 0
def gx_ev(sm, hid):
    out = []
    for p in (sm.get('plays') or [])[-14:]:
        t = str((p.get('team') or {}).get('id') or '')
        out.append([str(p.get('id')), str((p.get('type') or {}).get('text') or ''), -1 if not t else 0 if t == str(hid) else 1, str(p.get('text') or '')[:110], int((p.get('period') or {}).get('number') or 0), str((p.get('clock') or {}).get('displayValue') or ''), _ms(p.get('wallclock'))])
    return out
def gx_evs(sm, hn):
    out, seen = [], set()
    for q in sm.get('commentary') or []:
        p = q.get('play') or {}; ty = str((p.get('type') or {}).get('type') or '')
        if not ty or p.get('id') in seen: continue
        seen.add(p.get('id')); t = (p.get('team') or {}).get('displayName')
        out.append([str(p.get('id')), ty, -1 if not t else 0 if t == hn else 1, str(p.get('text') or q.get('text') or '')[:150], int((p.get('period') or {}).get('number') or 0), str((p.get('clock') or {}).get('displayValue') or ''), _ms(p.get('wallclock'))])
    return out[-14:]
def gx_soc(sm):
    cs = (((sm.get('header') or {}).get('competitions') or [{}])[0]).get('competitors') or []
    hc = next((c for c in cs if c.get('homeAway') == 'home'), None)
    if not hc: return None
    hn, hid = hc['team'].get('displayName'), str(hc['team'].get('id'))
    TY = {'shot-on-target': 'S', 'shot-off-target': 'M', 'shot-hit-woodwork': 'W', 'shot-blocked': 'B', 'corner-awarded': 'C', 'foul': 'F', 'handball': 'F', 'offside': 'O', 'yellow-card': 'Y', 'red-card': 'R', 'penalty---missed': 'P', 'penalty---saved': 'P'}
    ev, seen, nm = [], set(), []
    for q in sm.get('commentary') or []:
        p = q.get('play') or {}; t = (p.get('type') or {}).get('type') or ''
        k = 'G' if t == 'goal' or t.startswith('goal--') or t == 'penalty---scored' else 'N' if t == 'own-goal' else TY.get(t)
        if not k or p.get('id') in seen or not p.get('team') or int((p.get('period') or {}).get('number') or 0) > 4: continue
        seen.add(p.get('id'))
        a = p.get('participants') or []; who = ((a[0].get('athlete') or {}).get('displayName') if a else '') or ''
        ev.append([str(p.get('id')), int((p.get('clock') or {}).get('value') or 0), str((p.get('clock') or {}).get('displayValue') or ''), 0 if (p['team'].get('displayName') == hn) else 1, k, p.get('fieldPositionX'), p.get('fieldPositionY'), _nid(nm, who)])
    st = {}
    for tm in (sm.get('boxscore') or {}).get('teams') or []:
        i = 0 if str((tm.get('team') or {}).get('id')) == hid else 1
        for z in tm.get('statistics') or []:
            if z.get('name') in ('possessionPct', 'totalShots', 'shotsOnTarget', 'wonCorners', 'foulsCommitted', 'offsides', 'saves'):
                try: st.setdefault(z['name'], [0, 0])[i] = float(z.get('displayValue') or 0)
                except Exception: pass
    if not ev and not st: return None
    late = {e[0] for e in ev[-6:]}
    return {'k': 'soc', 'e': [e for e in ev if e[4] not in 'FO' or e[0] in late], 'nm': nm, 'st': st, 'ev': gx_evs(sm, hn)}
# league names as API-Football writes them → ESPN boards that carry positions (used for the picture only)
GX_SOC = {'Premier League': 'eng.1', 'Championship': 'eng.2', 'League One': 'eng.3', 'League Two': 'eng.4', 'FA Cup': 'eng.fa', 'League Cup': 'eng.league_cup', 'La Liga': 'esp.1', 'Segunda División': 'esp.2', 'Copa del Rey': 'esp.copa_del_rey', 'Super Cup': 'esp.super_cup',
          'Bundesliga': 'ger.1', '2. Bundesliga': 'ger.2', 'DFB Pokal': 'ger.dfb_pokal', 'Serie A': 'ita.1', 'Serie B': 'ita.2', 'Coppa Italia': 'ita.coppa_italia', 'Ligue 1': 'fra.1', 'Ligue 2': 'fra.2', 'Coupe de France': 'fra.coupe_de_france', 'Eredivisie': 'ned.1',
          'Jupiler Pro League': 'bel.1', 'Süper Lig': 'tur.1', 'Premiership': 'sco.1', 'Super League 1': 'gre.1', 'Primeira Liga': 'por.1', 'Major League Soccer': 'usa.1', 'J1 League': 'jpn.1', 'A-League': 'aus.1', 'K League 1': 'kor.1',
          'UEFA Champions League': 'uefa.champions', 'UEFA Europa League': 'uefa.europa', 'UEFA Europa Conference League': 'uefa.europa.conf', 'UEFA Conference League': 'uefa.europa.conf'}
def gx_flow(g):
    # Korean basketball and volleyball have no positions: the score at every change is kept, for the flow line
    try:
        if g.get('hs') is None or not (g.get('live') or g.get('fin')): return
        P = g.get('per') or []; f = g.setdefault('gf', [])
        r = [len(P), int(P[-1][0] or 0), int(P[-1][1] or 0)] if g.get('sp') == '배구' and P else [len(P), int(g['hs']), int(g['as'])] if g.get('sp') == '농구' else None
        if r and (not f or f[-1][:3] != r): f.append(r + [int(NOW)]); del f[:-260]
        if g.get('sp') == '농구':  # R1335: a row noted under a quarter still to come
            for i in range(len(f) - 2, -1, -1): f[i][0] = min(f[i][0], f[i + 1][0])
    except Exception as e: log.append('gf ' + str(e)[:50])
# ---------------- R1319 end ----------------
# R1319: positions for live soccer games, several games at once: every 30 s, every 12 s while few are on, and every pass while the score
# is ahead of the goals in the picture (R1330, 형님 12/26 12:00 "싱크도 맞게 해주고 딜레이도 없게만들어줘")
def _behind(g):
    x = g.get('gx') or {}
    return x.get('k') == 'soc' and g.get('hs') is not None and g.get('as') is not None and sum(1 for e in x.get('e') or [] if e[4] in 'GN') < int(g['hs']) + int(g['as']) and NOW - g.get('_bhAt', NOW) < 180
try:
    from concurrent.futures import ThreadPoolExecutor
    _want = [g for g in G.values() if g.get('sp') == '축구' and (g.get('live') or (g.get('fin') and (g.get('gx') or g.get('via') == 'espn') and not g.get('_gxFin') and NOW - g.get('finAt', NOW) < 1800)) and (g.get('_es') or GX_SOC.get(g.get('lg')))]
    _need = [g for g in _want if not g.get('_es') and GX_SOC.get(g.get('lg')) and NOW - g.get('_esAt', 0) > 240]
    def _brd(a):
        try: return a, get(f'https://site.api.espn.com/apis/site/v2/sports/soccer/{a[0]}/scoreboard?dates={a[1]}', timeout=10).get('events', [])
        except Exception: return a, []
    if _need:
        _ks = sorted({(GX_SOC[g['lg']], dt.datetime.utcfromtimestamp(g['t'] / 1000 - h * 3600).strftime('%Y%m%d')) for g in _need for h in (0, 6)})
        with ThreadPoolExecutor(6) as ex: _bd = list(ex.map(_brd, _ks))
        for g in _need:
            g['_esAt'] = NOW
            for (code, _d), evs in _bd:
                if code != GX_SOC[g['lg']]: continue
                for ev in evs:
                    cs = ((ev.get('competitions') or [{}])[0]).get('competitors') or []
                    hc = next((c for c in cs if c.get('homeAway') == 'home'), None); ac = next((c for c in cs if c.get('homeAway') == 'away'), None)
                    if not hc or not ac or abs(dt.datetime.fromisoformat(ev['date'].replace('Z', '+00:00')).timestamp() - g['t'] / 1000) > 5400: continue
                    if _same(hc['team'].get('displayName'), g['h']) and _same(ac['team'].get('displayName'), g['a']): g['_es'] = [code, str(ev['id'])]
    for g in _want:
        if (g.get('hs'), g.get('as')) != tuple(g.get('_bhS') or ()): g['_bhS'] = [g.get('hs'), g.get('as')]; g['_bhAt'] = NOW
    _few = 11 if len(_want) <= 6 else 26
    _go = sorted([g for g in _want if g.get('_es') and NOW - g.get('_gxAt', 0) >= (5 if _behind(g) else _few)], key=lambda g: (not _behind(g), g.get('_gxAt', 0)))[:16]
    def _sum(g):
        try: sm = get(f"https://site.api.espn.com/apis/site/v2/sports/soccer/{g['_es'][0]}/summary?event={g['_es'][1]}", timeout=12)
        except Exception as e: return g, None
        if g.get('via') == 'espn':  # R1395: the same answer writes the 문자중계 while ESPN is the source
            try: soc_espn(g, sm)
            except Exception as e: log.append('espn feed ' + str(e)[:80])
        try: return g, gx_soc(sm) or {}
        except Exception as e: return g, {}
    if _go:
        with ThreadPoolExecutor(8) as ex:
            for g, r in ex.map(_sum, _go):
                g['_gxAt'] = NOW
                if r: g['gx'] = r
                if g.get('fin') and r is not None and NOW - g.get('finAt', NOW) > 90: g['_gxFin'] = 1  # R1395: read once more after the end, for the last events
except Exception as e:
    log.append('gx soc ' + str(e)[:80])

# ---------------- NBA (ESPN) ----------------
def nba_kr(text):
    t = text
    a = re.search(r'\((.+?) assists\)', t); ast = a.group(1) if a else ''
    t = re.sub(r'\s*\(.+? assists\)', '', t)
    m = re.match(r'(.+?) makes (.*)', t)
    if m:
        who, what = m.group(1), m.group(2).lower()
        if 'free throw' in what:
            k = re.search(r'free throw (\d) of (\d)', what); kind = f'자유투 성공' + (f' ({k.group(1)}/{k.group(2)})' if k else '')
        elif 'three point' in what:
            ft = re.search(r'(\d+)-foot', what); kind = '3점슛 성공' + (f' ({ft.group(1)}ft)' if ft else '')
        elif 'dunk' in what:
            kind = '덩크 성공'
        elif 'layup' in what:
            kind = '레이업 성공'
        elif 'hook' in what:
            kind = '훅슛 성공'
        else:
            kind = '2점슛 성공'
        return f'{who} {kind}' + (f' · 도움 {ast}' if ast else '')
    m = re.match(r'End of the (\d)\w\w Quarter', t)
    if m:
        return f'{m.group(1)}쿼터 종료'
    if t.startswith('End of Game'):
        return '경기 종료'
    return None
try:
    # R828: ESPN files games under the US date, so a noon-KST game sits on the previous UTC day; look back 14h so it gets its final score
    for d in sorted({dt.datetime.utcfromtimestamp(NOW - h * 3600).strftime('%Y%m%d') for h in (14, 6, 0)}):
        sb = get(f'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard?dates={d}')
        for ev in sb.get('events', []):
            c = ev['competitions'][0]; stt = c['status']['type']
            if stt['state'] == 'pre':
                pre_espn(ev, 'nba', '농구', 'NBA'); continue
            gid = f"nba{ev['id']}"
            if pre_gone(stt, gid): continue
            g = G.get(gid)
            if stt['state'] == 'post' and (not g or g.get('fin')):
                continue
            H = next(x for x in c['competitors'] if x['homeAway'] == 'home'); A = next(x for x in c['competitors'] if x['homeAway'] == 'away')
            g = g or {'id': gid, 'sp': '농구', 'src': 'espn', 'lg': 'NBA', 't': int(dt.datetime.fromisoformat(ev['date'].replace('Z', '+00:00')).timestamp() * 1000), 'h': H['team']['displayName'], 'a': A['team']['displayName']}
            g.update({'hs': int(H.get('score') or 0), 'as': int(A.get('score') or 0), 'per': [[int(x.get('value') or 0) for x in (H.get('linescores') or [])], [int(x.get('value') or 0) for x in (A.get('linescores') or [])]],
                      'clock': c['status'].get('displayClock') or '', 'q': c['status'].get('period'), 'stx': stt.get('shortDetail') or '', 'live': stt['state'] == 'in', 'fin': stt['state'] == 'post', 'up': int(NOW * 1000)})
            g['per'] = list(map(list, zip(*g['per']))) if g['per'][0] else []
            if g['fin'] and not g.get('finAt'):
                g['finAt'] = NOW; g['stx'] = '경기 종료'
            try:
                sm = get(f"https://site.api.espn.com/apis/site/v2/sports/basketball/nba/summary?event={ev['id']}")
                # R859 (owner 11/10 "NBA 선수별로 득점나오게 할수없나?"): top scorers of each team from the box score
                try:
                    bx = {}
                    for tm in ((sm.get('boxscore') or {}).get('players') or []):
                        side = 'h' if str((tm.get('team') or {}).get('id')) == str(H['team'].get('id')) else 'a'
                        st0 = (tm.get('statistics') or [{}])[0]; lab = st0.get('labels') or st0.get('names') or []
                        ix = {k: lab.index(k) for k in ('PTS', 'REB', 'AST', 'MIN', 'FG', '3PT', 'FT') if k in lab}
                        if 'PTS' not in ix: continue
                        rows = []
                        for at in st0.get('athletes') or []:
                            sv = at.get('stats') or []
                            if len(sv) <= ix['PTS']: continue
                            def num(k):
                                try: return int(sv[ix[k]])
                                except Exception: return 0
                            rows.append([(at.get('athlete') or {}).get('shortName') or (at.get('athlete') or {}).get('displayName') or '', num('PTS'), num('REB') if 'REB' in ix else 0, num('AST') if 'AST' in ix else 0] + [str(sv[ix[k]]) if k in ix else '' for k in ('FG', '3PT', 'FT')])
                        rows.sort(key=lambda r: -r[1]); bx[side] = [r for r in rows if r[1] > 0][:6]
                    if bx.get('h') or bx.get('a'): g['bx'] = bx
                except Exception as e:
                    log.append('nba box ' + str(e)[:60])
                sm['plays'] = core_plays('basketball/leagues/nba', ev['id'], sm)
                _l = next((p for p in reversed(sm['plays']) if p.get('homeScore') is not None), None)
                if g.get('live') and _l and int(_l['homeScore']) >= g['hs'] and int(_l['awayScore'] or 0) >= g['as']: g['hs'], g['as'] = int(_l['homeScore']), int(_l['awayScore'] or 0)
                if g.get('live'):
                    try: g['per'] = per_plays(sm['plays'], g.get('q'), g.get('per'))
                    except Exception as e: log.append('nba per ' + str(e)[:60])
                try:
                    g['gx'] = gx_nba(sm, H['team'].get('id')) or g.get('gx')
                    if g.get('gx'): g['gx'].pop('N', None); g['gx'].update({'N': sm['_core'], 'hid': str(H['team'].get('id'))} if sm.get('_core') else {}); g['gx']['ev'] = gx_ev(sm, H['team'].get('id'))
                except Exception as e: log.append('gx nba ' + str(e)[:60])
                for p in (sm.get('plays') or [])[-120:]:
                    if not (p.get('scoringPlay') or re.match(r'End of', p.get('text') or '')):
                        continue
                    kr = nba_kr(p.get('text') or '')
                    if not kr:
                        continue
                    q = (p.get('period') or {}).get('number'); clk = (p.get('clock') or {}).get('displayValue') or ''
                    pre = f'{q}Q {clk} ' if 'End' not in (p.get('text') or '') else '⏸ '
                    feed_add(g, pre + kr + f" · {p.get('homeScore')}:{p.get('awayScore')}", 'three' if '3점' in kr else 'period' if '종료' in kr else 'score', key='p' + str(p.get('id')))
            except Exception as e:
                log.append('nba sum ' + str(e)[:80])
            G[gid] = g
except Exception as e:
    log.append('nba ' + str(e)[:120])
# R922 (owner 11/16 "NHL도 문자중계 해줘"): NHL from ESPN's public scoreboard + summary (goals and period ends as the 문자중계)
try:
    for d in sorted({dt.datetime.utcfromtimestamp(NOW - h * 3600).strftime('%Y%m%d') for h in (14, 6, 0)}):
        sb = get(f'https://site.api.espn.com/apis/site/v2/sports/hockey/nhl/scoreboard?dates={d}')
        for ev in sb.get('events', []):
            c = ev['competitions'][0]; stt = c['status']['type']
            if stt['state'] == 'pre':
                pre_espn(ev, 'nhl', '하키', 'NHL'); continue
            gid = f"nhl{ev['id']}"
            if pre_gone(stt, gid): continue
            g = G.get(gid)
            if stt['state'] == 'post' and (not g or g.get('fin')):
                continue
            H = next(x for x in c['competitors'] if x['homeAway'] == 'home'); A = next(x for x in c['competitors'] if x['homeAway'] == 'away')
            g = g or {'id': gid, 'sp': '하키', 'src': 'espn', 'lg': 'NHL', 't': int(dt.datetime.fromisoformat(ev['date'].replace('Z', '+00:00')).timestamp() * 1000), 'h': H['team']['displayName'], 'a': A['team']['displayName']}
            per = [[int(x.get('value') or 0) for x in (H.get('linescores') or [])], [int(x.get('value') or 0) for x in (A.get('linescores') or [])]]
            g.update({'hs': int(H.get('score') or 0), 'as': int(A.get('score') or 0), 'per': list(map(list, zip(*per))) if per[0] else [],
                      'clock': c['status'].get('displayClock') or '', 'q': c['status'].get('period'), 'stx': stt.get('shortDetail') or '', 'live': stt['state'] == 'in', 'fin': stt['state'] == 'post', 'up': int(NOW * 1000)})
            if g['live']:
                pq = c['status'].get('period') or 0; sd = stt.get('shortDetail') or ''
                pname = f'{pq}피리어드' if pq <= 3 else ('연장' if pq == 4 else '승부치기')
                g['stx'] = (pname + ' 종료' if sd.startswith('End') else '피리어드 휴식' if 'Intermission' in sd else f"{pname} {g['clock']}")
            if g['fin'] and not g.get('finAt'):
                g['finAt'] = NOW; g['stx'] = '경기 종료'
            try:
                sm = get(f"https://site.api.espn.com/apis/site/v2/sports/hockey/nhl/summary?event={ev['id']}")
                hid = str(H['team'].get('id'))
                sm['plays'] = core_plays('hockey/leagues/nhl', ev['id'], sm)
                if g.get('live'):
                    try: g['per'] = per_plays(sm['plays'], g.get('q'), g.get('per'))
                    except Exception as e: log.append('nhl per ' + str(e)[:60])
                try:
                    g['gx'] = gx_nhl(sm, hid) or g.get('gx')
                    if g.get('gx'): g['gx'].pop('N', None); g['gx'].update({'N': sm['_core'], 'hid': hid} if sm.get('_core') else {}); g['gx']['ev'] = gx_ev(sm, hid)
                except Exception as e: log.append('gx nhl ' + str(e)[:60])
                for p in (sm.get('plays') or [])[-200:]:
                    txt = p.get('text') or ''
                    pn = (p.get('period') or {}).get('number'); clk = (p.get('clock') or {}).get('displayValue') or ''
                    if p.get('scoringPlay'):
                        side = '홈' if str((p.get('team') or {}).get('id')) == hid else '원정'
                        who = re.split(r' \(|,', txt)[0].strip(); who = re.sub(r'\s+Goal$', '', who)
                        feed_add(g, f"{pn}P {clk} 🚨 골! {who} ({side})" + (f" · {p.get('homeScore')}:{p.get('awayScore')}" if p.get('homeScore') is not None else ''), 'score', key='h' + str(p.get('id')))
                    elif re.match(r'End of', txt):
                        feed_add(g, f"⏸ {pn}피리어드 종료", 'period', key='h' + str(p.get('id')))
            except Exception as e:
                log.append('nhl sum ' + str(e)[:80])
            G[gid] = g
except Exception as e:
    log.append('nhl ' + str(e)[:120])
# R828 (owner: "문자중계 종료된경기가 아직도 진행 나오는게 있네"): an NBA game ESPN stopped reporting while 'live' is closed after 25 min without an update
for g in G.values():
    if g.get('src') == 'espn' and g.get('live') and not g.get('fin') and NOW * 1000 - (g.get('up') or 0) > 25 * 60 * 1000:
        g.update({'live': False, 'fin': True, 'finAt': NOW, 'stx': '경기 종료'})

# ---------------- 국내 (API-Sports free: basketball / volleyball / baseball) ----------------
KR = {
 'basketball': [('JungKwanJang', '정관장'), ('Knights', 'SK'), ('Thunders', '삼성'), ('KCC', 'KCC'), ('Sakers', 'LG'), ('Sono', '소노'), ('Sonicboom', 'KT'), ('Promy', 'DB'), ('Wonju', 'DB'), ('Suwon KT', 'KT'), ('Seoul SK', 'SK'), ('Seoul Samsung', '삼성'), ('Changwon', 'LG'), ('Goyang', '소노'), ('Busan KCC', 'KCC'), ('Anyang', '정관장'), ('Ulsan', '현대모비스'), ('Daegu', '가스공사'), ('Mobis', '현대모비스'), ('Pegasus', '가스공사'), ('KOGAS', '가스공사'),
                ('Hana', '하나은행'), ('KB Stars', 'KB'), ('Woori', '우리은행'), ('Samsung Life', '삼성생명'), ('Blue Minx', '삼성생명'), ('Shinhan', '신한은행'), ('S-Birds', '신한은행'), ('BNK', 'BNK')],
 'volleyball': [('Blue Fangs', '삼성화재'), ('SOOP', '숲 수퍼스'), ('KAL', '대한항공'), ('Korean Air', '대한항공'), ('Kepco', '한국전력'), ('Hyundai Capital', '현대캐피탈'), ('Samsung Fire', '삼성화재'), ('OK', 'OK'), ('Woori', '우리카드'), ('KB Insurance', 'KB손해보험'),
                ('IBK', 'IBK'), ('GS Caltex', 'GS칼텍스'), ('Hyundai E', '현대건설'), ('Heungkuk', '흥국생명'), ('Expressway', '도로공사'), ('Gimcheon', '도로공사'), ('Red Sparks', '정관장'), ('JKJ', '정관장'), ('Daejeon', '정관장'), ('Hwaseong', 'IBK'), ('Incheon', '흥국생명'), ('Suwon Hyundai', '현대건설'), ('Gwangju', '페퍼'), ('Pepper', '페퍼'),
                # R1333: the feed sends nicknames for some teams (12/26 14:02 'Hyundai Skywalkers' stood in English on the card)
                ('Skywalkers', '현대캐피탈'), ('Jumbos', '대한항공'), ('Vixtorm', '한국전력'), ('Hillstate', '현대건설'), ('Hill State', '현대건설'), ('Pink Spiders', '흥국생명'), ('Hi-Pass', '도로공사'), ('Hi Pass', '도로공사'), ('Altos', 'IBK')],
 'baseball': [('Samsung', '삼성'), ('KT Wiz', 'KT'), ('LG', 'LG'), ('Doosan', '두산'), ('SSG', 'SSG'), ('Kiwoom', '키움'), ('Hanwha', '한화'), ('Lotte', '롯데'), ('NC', 'NC'), ('Kia', 'KIA')]}
def kr(sport, name):
    for k, v in KR[sport]:
        if k.lower() in name.lower():
            return v
    return name
HOST = {'basketball': 'v1.basketball.api-sports.io', 'volleyball': 'v1.volleyball.api-sports.io', 'baseball': 'v1.baseball.api-sports.io'}
SPK = {'basketball': '농구', 'volleyball': '배구', 'baseball': '야구'}
def dom_due(sport):
    sch = (prev.get('sched') or {}).get(sport) or {}
    if sch.get('day') != TODAY:
        # R1335: an answer that was no answer (calls for the day used up at 00:00) is asked again 10 minutes later, not every pass
        return NOW - last.get(sport, 0) >= 600 or sch.get('no') != TODAY
    # R1335 (12/26: 국내농구 was missing all day): a day that looked empty is looked at again every 3 hours
    if not sch.get('ids') and NOW - last.get(sport, 0) >= 3 * 3600:
        return True
    ts = sch.get('t') or []
    on = any(t / 1000 - 10 * 60 <= NOW <= t / 1000 + 4 * 3600 for t in ts) and any(not G.get(i, {}).get('fin') for i in sch.get('ids', [])) if ts else False
    left = {'basketball': 68, 'volleyball': 86}.get(sport, 92) - calls.get(sport, 0)  # R861: basketball keeps ~22 calls a day for player records
    if not on or left <= 0:
        return False
    span = (max(ts) / 1000 + (3.6 if sport == 'baseball' else 2.4) * 3600) - NOW  # until the last game should end
    # R883 (owner 11/12 "배구중계 뭐지? 끝난지가 언젠데"): a five-set match ran past the expected end, the day's calls ran out at
    # 5세트 12:10 and the card stayed "live" for hours. Ten calls are now held back for games that run long (one every 4 min).
    gap = min(300, max(60, span / max(1, left - 10))) if span > 0 else 240
    return NOW - last.get(sport, 0) >= gap - 5
def _pts(sport, hs, as_, per):
    if sport == 'volleyball':
        return (hs or 0) * 1000 + sum((x[0] or 0) + (x[1] or 0) for x in per or [] if x and x[0] is not None)
    return (hs or 0) + (as_ or 0)

def kr_apply(sport, it, in_list):
    # R1120: one api-sports game (or a Highlightly game rewritten in the same shape) applied to the board
    gid = f"{sport[:2]}{it['id']}"; t = int(it['timestamp']) * 1000
    st = it['status']; short = st.get('short') or ''
    g = G.get(gid) or {'id': gid, 'sp': SPK[sport], 'src': 'as', 'lg': it['league']['name'], 't': t, 'h': kr(sport, it['teams']['home']['name']), 'a': kr(sport, it['teams']['away']['name'])}
    g['h'], g['a'] = kr(sport, it['teams']['home']['name']), kr(sport, it['teams']['away']['name'])
    g['hid'] = it['teams']['home'].get('id')
    ph, pa = g.get('hs'), g.get('as')
    _old = {k: g[k] for k in ('per', 'stx', 'clock', 'hits') if k in g}
    fin = short in ('FT', 'AOT', 'AP', 'FIN', 'POST') or 'Finished' in (st.get('long') or '')
    notstarted = short in ('NS', 'TBD', 'CANC', 'PST', 'POST') and not fin
    if sport == 'basketball':
        S = it['scores']; hs, as_ = S['home']['total'], S['away']['total']
        qs = [[S['home'].get(k), S['away'].get(k)] for k in ('quarter_1', 'quarter_2', 'quarter_3', 'quarter_4', 'over_time')]
        per = [q for q in qs if q[0] is not None]
        # R1335: the source fills the quarters still to come with 0:0 at a break (12/26: 'DB' stood in the 4th quarter after the first)
        _q = {'Q1': 1, 'Q2': 2, 'Q3': 3, 'Q4': 4, 'HT': 2, 'BT': 1}.get(short, 9)
        while not fin and _q < 9 and len(per) > _q and not (per[-1][0] or 0) + (per[-1][1] or 0): per = per[:-1]
        g.update({'per': per, 'clock': (f"{st.get('timer')}분" if st.get('timer') and short not in ('HT', 'BT') else ''), 'stx': {'Q1': '1쿼터', 'Q2': '2쿼터', 'Q3': '3쿼터', 'Q4': '4쿼터', 'OT': '연장', 'BT': '쿼터 휴식', 'HT': '하프타임'}.get(short, st.get('long'))})
    elif sport == 'volleyball':
        S = it['scores']; hs, as_ = S['home'], S['away']; P = it.get('periods') or {}
        per = [[P[k]['home'], P[k]['away']] for k in ('first', 'second', 'third', 'fourth', 'fifth') if P.get(k) and P[k].get('home') is not None]
        g.update({'per': per, 'clock': '', 'stx': {'S1': '1세트', 'S2': '2세트', 'S3': '3세트', 'S4': '4세트', 'S5': '5세트'}.get(short, st.get('long'))})
    else:
        S = it['scores']; hs, as_ = S['home']['total'], S['away']['total']
        inn = [[S['home']['innings'].get(str(i)), S['away']['innings'].get(str(i))] for i in range(1, 10)]
        per = [q for q in inn if q[0] is not None or q[1] is not None]
        g.update({'per': per, 'hits': [S['home'].get('hits'), S['away'].get('hits')], 'clock': '', 'stx': re.sub(r'Inning (\d+)', r'\1회', st.get('long') or '')})
    # R1120: a slower source never moves the board back (Highlightly may already be ahead of api-sports, or the other way round)
    if hs is not None and g.get('hs') is not None and not fin and _pts(sport, hs, as_, per) < _pts(sport, g['hs'], g['as'], _old.get('per') or []):
        g.update(_old); G[gid] = g; return
    if it.get('_hl'):
        if notstarted or hs is None:
            return
        g['_hlAt'] = int(NOW * 1000)
    if notstarted or hs is None:
        g.update({'live': False, 'fin': False, 'hs': None, 'as': None}); G[gid] = g
        if short in ('NS', 'TBD'): g['preAt'] = int(NOW * 1000)  # R1332
        else: g.pop('preAt', None)
        return
    g.update({'hs': hs, 'as': as_, 'live': not fin, 'fin': fin, 'up': int(NOW * 1000)})
    H, A = g['h'], g['a']
    # ---- 중계 문장 (점수 변화로 작성) ----
    if sport == 'basketball':
        prevper = g.get('_per') or []
        brk = short in ('HT', 'BT')
        # a quarter that has not started yet (0:0 at a break) is not "finished"
        if per and (per[-1][0] or 0) + (per[-1][1] or 0) == 0 and not fin:
            per = per[:-1]; brk = True
        g['feed'] = [x for x in g.get('feed', []) if not (str(x.get('k', '')).startswith('q') and '이 쿼터' in x.get('x', '') and ' 0:0 ' in x.get('x', ''))]
        for i, q in enumerate(per):
            done = i < len(per) - 1 or fin or brk
            if done and (i >= len(prevper) or not prevper[i][2:] or (prevper[i][0] or 0) + (prevper[i][1] or 0) == 0):
                nm = f'{i+1}쿼터' if i < 4 else '연장'
                cum = [sum(x[0] or 0 for x in per[:i+1]), sum(x[1] or 0 for x in per[:i+1])]
                lead = H if cum[0] > cum[1] else A if cum[1] > cum[0] else None
                feed_add(g, f'⏸ {nm} 종료 · 이 쿼터 {H} {q[0]}:{q[1]} {A} · 누적 {cum[0]}:{cum[1]}' + (f' ({lead} {abs(cum[0]-cum[1])}점 리드)' if lead else ' (동점)'), 'period', key=f'q{i}')
        g['_per'] = [q + ['d'] if (i < len(per) - 1 or fin or brk) else q for i, q in enumerate(per)]
        if ph is not None and (hs, as_) != (ph, pa) and not fin:
            dh, da = hs - ph, as_ - pa
            run = H if dh - da >= 7 else A if da - dh >= 7 else None
            flip = (ph - pa) * (hs - as_) < 0
            tag = '🔥 ' + run + f' {max(dh,da)}:{min(dh,da)} 몰아치기! ' if run else ''
            tag += '🔄 역전! ' if flip else '🤝 동점! ' if hs == as_ else ''
            feed_add(g, f"🏀 {g.get('stx','')} {g.get('clock','')} · {tag}{H} {hs}:{as_} {A} (득점 {H} +{dh} · {A} +{da})".replace('  ', ' '), 'run' if run or flip else 'score', key=f's{hs}-{as_}')
    elif sport == 'volleyball':
        prevn = g.get('_sets', 0)
        done = len(per) if fin else max(0, len(per) - 1)
        for i in range(prevn, done):
            q = per[i]; w = H if q[0] > q[1] else A
            sh = sum(1 for x in per[:i+1] if x[0] > x[1]); sa = sum(1 for x in per[:i+1] if x[1] > x[0])
            feed_add(g, f'🏐 {i+1}세트 {w} 승리 {q[0]}:{q[1]} · 세트 스코어 {H} {sh}:{sa} {A}', 'period', key=f'set{i}')
        g['_sets'] = done
        if per and not fin:
            cur = per[-1]; pc = g.get('_cur') or [0, 0]
            dh, da = (cur[0] or 0) - pc[0], (cur[1] or 0) - pc[1]
            if cur != pc and len(per) == g.get('_curn', 0) and dh >= 0 and da >= 0:
                run = H if dh - da >= 4 else A if da - dh >= 4 else None
                sh = sum(1 for x in per[:-1] if x[0] > x[1]); sa = sum(1 for x in per[:-1] if x[1] > x[0])
                feed_add(g, f'🏐 {len(per)}세트 {H} {cur[0]}:{cur[1]} {A} (이번에 {dh}:{da} 득점 · 세트 {sh}:{sa})' + (f' · 🔥 {run} {max(dh,da)}:{min(dh,da)} 연속 득점' if run else '') + (' · 세트포인트!' if max(cur) >= 24 and abs(cur[0]-cur[1]) >= 1 and len(per) < 5 or max(cur) >= 14 and len(per) == 5 else ''), 'run' if run else 'score', key=f'c{len(per)}-{cur[0]}-{cur[1]}')
            g['_cur'] = [cur[0] or 0, cur[1] or 0]; g['_curn'] = len(per)
    else:
        prevr = g.get('_inn') or []
        for i, q in enumerate(per):
            for side, idx, nm in ((A, 1, '초'), (H, 0, '말')):
                r = q[idx]
                pr = prevr[i][idx] if i < len(prevr) and prevr[i][idx] is not None else 0
                if r is not None and r > pr:
                    add = r - pr
                    feed_add(g, f'⚾ {i+1}회{nm} {side} 득점! +{add}점' + (f' (이번 회 {r}점)' if pr else '') + (f' · {H} {hs}:{as_} {A}' if prevr else ''), 'score', key=f'i{i}{idx}{r}')
        g['_inn'] = per
    if fin:
        if not g.get('finAt'):
            # R883: a final found late by the recheck is dated when the game really ended (about 3 h after the start), so yesterday's game clears with yesterday's
            g['finAt'] = NOW if in_list else min(NOW, g.get('t', NOW * 1000) / 1000 + 3 * 3600)
        g['stx'] = '경기 종료'; g['clock'] = ''
        feed_add(g, f'🏁 경기 종료 · {H} {hs}:{as_} {A}', 'end', key='end')
    G[gid] = g

sched = prev.get('sched') or {}
for sport in ('basketball', 'volleyball', 'baseball'):
    if not KEY:
        continue
    listed = dom_due(sport)
    # R883: a game still marked live with no update for 10+ minutes (calls ran out, or the day changed so the date list no
    # longer has it) is asked for by its own id every 10 minutes, from the calls kept above the daily pacing (up to 98)
    _sch = (prev.get('sched') or {}).get(sport) or {}
    _today = set(_sch.get('ids', [])) if _sch.get('day') == TODAY else set()
    stale = [g for g in G.values() if g.get('src') == 'as' and g.get('sp') == SPK[sport] and g.get('live') and NOW - (g.get('up') or 0) / 1000 > 600
             and NOW - g.get('_chk', 0) >= 600 and not (listed and g['id'] in _today)][:2]
    if not listed and not stale:
        continue
    try:
        items = []
        if listed:
            j = get(f'https://{HOST[sport]}/games?date={TODAY}&timezone=Asia/Seoul', key=True)
            calls[sport] = calls.get(sport, 0) + 1; last[sport] = NOW
            items = [(it, True) for it in j.get('response', [])]
            if j.get('errors') and not items:  # R1335: "request limit" comes back as an empty list with 'errors'
                log.append(sport + ' ' + str(j['errors'])[:80]); listed = False
                sched[sport] = {**((prev.get('sched') or {}).get(sport) or {}), 'no': TODAY}
        for g0 in stale:
            if calls.get(sport, 0) >= 92:
                break
            g0['_chk'] = NOW
            try:
                j = get(f"https://{HOST[sport]}/games?id={g0['id'][2:]}&timezone=Asia/Seoul", key=True)
                calls[sport] = calls.get(sport, 0) + 1
                items += [(it, False) for it in j.get('response', [])]
            except Exception as e:
                log.append(sport + ' recheck ' + str(e)[:80])
        ts, ids = [], []
        for it, in_list in items:
            if 'Korea' not in json.dumps(it.get('country') or {}):
                continue
            gid = f"{sport[:2]}{it['id']}"; t = int(it['timestamp']) * 1000
            if in_list:
                ts.append(t); ids.append(gid)
            kr_apply(sport, it, in_list)
        if listed:
            sched[sport] = {'day': TODAY, 't': ts, 'ids': ids}
    except Exception as e:
        log.append(sport + ' ' + str(e)[:120])

# R1120 (owner 12/11 16:19 "실시간문자중계 딜레이가 너무 느린것같다 … 바로바로 나오게"): api-sports' free plan allows only ~100
# calls a day per sport, so Korean games were refreshed every 2-5 min. While a KBL/WKBL/V리그 game is on, the paid Highlightly
# plan is asked too (one call per sport covers all Korean games), about every 30 s; whichever source is further along wins.
# Capped at 2500 calls a day here (was 700: used up at 17:19 on 12/26 with 6,261 of the paid calls left, and two games froze on the board), and it stops when Highlightly says fewer than 2,000 calls are left today.
HLK = re.sub(r'[\s"\']', '', os.environ.get('HL', ''))
HLQ = {'KBL': 'KBL', 'WKBL Women': 'WKBL', 'WKBL': 'WKBL', 'Volleyball League': 'V리그 남자', 'Volleyball League Women': 'V리그 여자', 'V-League': 'V리그 남자', 'V-League Women': 'V리그 여자'}
LGK0 = {'Volleyball League': 'V리그 남자', 'Volleyball League Women': 'V리그 여자', 'WKBL W': 'WKBL', 'KBL': 'KBL', 'KBO': 'KBO'}
def _sc(v):
    if isinstance(v, str) and '-' in v:
        try:
            a, b = [int(x.strip()) for x in v.split('-', 1)]
            return [a, b]
        except Exception:
            return None
    return None
def _hl_short(sport, desc):
    d = (desc or '').lower()
    if 'finish' in d or d in ('ended', 'final', 'after over time', 'after overtime'):
        return 'FT'
    if 'not started' in d or 'scheduled' in d or not d:
        return 'NS'
    if 'postpon' in d or 'cancel' in d or 'abandon' in d or 'suspend' in d or 'delay' in d:
        return 'PST'
    if 'half' in d and 'time' in d or d in ('halftime', 'ht'):
        return 'HT'
    if 'break' in d or 'pause' in d or 'interval' in d:
        return 'BT'
    if 'over' in d or 'extra' in d:
        return 'OT'
    for i, w in enumerate(('first', 'second', 'third', 'fourth', 'fifth')):
        if w in d or str(i + 1) in d:
            return ('S' if sport == 'volleyball' else 'Q') + str(i + 1)
    return 'LIVE'
hlx = list(prev.get('hlx') or [])[-40:]
hlq = prev.get('hlq') or {}
for sport in ('basketball', 'volleyball'):
    if not HLK or calls.get("hl", 0) >= 2500 or (hlq.get('day') == UTCDAY and hlq.get('left') is not None and hlq['left'] < 2000):
        break
    mine = [g for g in G.values() if g.get('src') == 'as' and g.get('sp') == SPK[sport] and not g.get('fin')
            and g.get('t', 0) / 1000 - 120 <= NOW <= g.get('t', 0) / 1000 + 4 * 3600]
    if not mine or NOW - last.get('hl' + sport, 0) < 25:
        continue
    last['hl' + sport] = NOW
    try:
        q = urllib.parse.urlencode({'date': TODAY, 'timezone': 'Asia/Seoul', 'limit': 100, 'countryName': 'South Korea'})
        req = urllib.request.Request(f'https://sports.highlightly.net/{sport}/matches?{q}', headers={'x-rapidapi-key': HLK, 'Accept': 'application/json', 'User-Agent': 'proto-live/1.0'})
        with urllib.request.urlopen(req, timeout=15) as r:
            left = r.headers.get('x-ratelimit-requests-remaining')
            d = json.loads(r.read().decode('utf-8', 'replace'))
        calls['hl'] = calls.get('hl', 0) + 1
        if left is not None and str(left).strip().isdigit():
            hlq = {'day': UTCDAY, 'left': int(str(left).strip()), 'at': int(NOW)}
        for m in (d.get('data') if isinstance(d, dict) else d) or []:
            st = m.get('state') or {}; sc = st.get('score') or {}
            desc = str(st.get('description') or ''); short = _hl_short(sport, desc)
            cur = _sc(sc.get('current'))
            if short in ('NS', 'PST') or not cur:
                continue
            try:
                hlt = dt.datetime.fromisoformat(str(m.get('date')).replace('Z', '+00:00')).timestamp()
            except Exception:
                continue
            hn = kr(sport, str((m.get('homeTeam') or {}).get('name') or '')); an = kr(sport, str((m.get('awayTeam') or {}).get('name') or ''))
            lg = HLQ.get(str((m.get('league') or {}).get('name') or ''), '')
            best, bs = None, 0
            for g in mine:
                if abs(g.get('t', 0) / 1000 - hlt) > 1800:
                    continue
                sc0 = (g.get('h') == hn) + (g.get('a') == an)
                if not sc0 and lg and LGK0.get(g.get('lg'), g.get('lg')) == lg and sum(1 for x in mine if abs(x.get('t', 0) / 1000 - hlt) <= 1800 and LGK0.get(x.get('lg'), x.get('lg')) == lg) == 1:
                    sc0 = 0.5
                if sc0 > bs:
                    best, bs = g, sc0
            if not best:
                continue
            g = best
            before = (g.get('hs'), g.get('as')); before_p = json.dumps(g.get('per'))
            if sport == 'basketball':
                qs = [_sc(sc.get(k)) for k in ('q1', 'q2', 'q3', 'q4', 'overTime')]
                S = {'home': {'total': cur[0]}, 'away': {'total': cur[1]}}
                for k, v in zip(('quarter_1', 'quarter_2', 'quarter_3', 'quarter_4', 'over_time'), qs):
                    S['home'][k] = v[0] if v else None; S['away'][k] = v[1] if v else None
                if not any(qs) and g.get('per'):  # no quarter split from Highlightly: keep the one on the board
                    for k, v in zip(('quarter_1', 'quarter_2', 'quarter_3', 'quarter_4', 'over_time'), g['per']):
                        S['home'][k], S['away'][k] = v[0], v[1]
                clk = st.get('clock')
                it = {'id': g['id'][2:], 'timestamp': int(g.get('t', 0) / 1000), 'country': {'name': 'South Korea'}, 'league': {'name': g.get('lg')},
                      'teams': {'home': {'name': g['h'], 'id': g.get('hid')}, 'away': {'name': g['a']}}, 'scores': S,
                      'status': {'short': short, 'long': g.get('stx') if short == 'LIVE' else desc, 'timer': clk if isinstance(clk, (int, str)) and str(clk).strip() not in ('', '0') else None}, '_hl': 1}
            else:
                P = {}
                for k, w in (('firstSet', 'first'), ('secondSet', 'second'), ('thirdSet', 'third'), ('fourthSet', 'fourth'), ('fifthSet', 'fifth')):
                    v = _sc(sc.get(k))
                    if v:
                        P[w] = {'home': v[0], 'away': v[1]}
                if not P:
                    continue
                if max(cur) > 3:  # 'current' is the set score; anything else is not understood
                    continue
                it = {'id': g['id'][2:], 'timestamp': int(g.get('t', 0) / 1000), 'country': {'name': 'South Korea'}, 'league': {'name': g.get('lg')},
                      'teams': {'home': {'name': g['h'], 'id': g.get('hid')}, 'away': {'name': g['a']}}, 'scores': {'home': cur[0], 'away': cur[1]}, 'periods': P,
                      'status': {'short': short, 'long': g.get('stx') if short == 'LIVE' else desc}, '_hl': 1}
            kr_apply(sport, it, False)
            after = (g.get('hs'), g.get('as'))
            hlx.append({'at': int(NOW), 'g': f"{g['h']}-{g['a']}", 'hl': f'{cur[0]}-{cur[1]} {desc}'[:40], 'b': f'{before[0]}-{before[1]}', 'used': after != before or json.dumps(g.get('per')) != before_p})
    except Exception as e:
        log.append('hl ' + sport + ' ' + str(e)[:80])
        if getattr(e, 'code', 0) in (401, 402, 403, 429): last['hl' + sport] = NOW + 1800  # R1395: the paid plan is over or used up — the free scores go on alone

# R861 (owner 11/10 "공식사이트 안되면 타분석 사이트는 안되나?"): KBL·WKBL player records from the same licensed API
# (API-Sports basketball /games/statistics/players) — every 10 min per live game, once more at the final, max 3 a pass
if KEY:
    _bn = 0
    for gid, g in G.items():
        if g.get('src') != 'as' or g.get('sp') != '농구' or not g.get('hid') or g.get('hs') is None or _bn >= 3 or calls.get('basketball', 0) >= 88:
            continue
        need = (g.get('live') and NOW - g.get('_bxAt', 0) >= 600) or (g.get('fin') and not g.get('_bxFin'))
        if not need:
            continue
        _bn += 1
        try:
            r = get(f"https://{HOST['basketball']}/games/statistics/players?id={gid[2:]}", key=True)
            calls['basketball'] = calls.get('basketball', 0) + 1; g['_bxAt'] = NOW
            if g.get('fin'): g['_bxFin'] = 1
            bx = {'h': [], 'a': []}
            for x in r.get('response') or []:
                side = 'h' if (x.get('team') or {}).get('id') == g.get('hid') else 'a'
                pts = int(x.get('points') or 0)
                if pts <= 0: continue
                bx[side].append([(x.get('player') or {}).get('name') or '', pts, int((x.get('rebounds') or {}).get('total') or 0), int(x.get('assists') or 0)])
            for k in bx:
                bx[k] = sorted(bx[k], key=lambda r: -r[1])[:6]
            if bx['h'] or bx['a']: g['bx'] = bx
        except Exception as e:
            log.append('kbl box ' + str(e)[:60])

LGK = {'Volleyball League': 'V리그 남자', 'Volleyball League Women': 'V리그 여자', 'WKBL W': 'WKBL', 'KBL': 'KBL', 'KBO': 'KBO'}
for g in G.values():
    g['lg'] = LGK.get(g.get('lg'), g.get('lg'))
for g in G.values():
    if g.get('src') == 'as': gx_flow(g)
    if g.get('fin') and g.get('gx'): g['gx'].pop('ev', None)
    # R1319: the picture of a game that ended more than 14 h ago is dropped, so the board stays small
    if g.get('fin') and NOW - (g.get('finAt') or NOW) > 14 * 3600: g.pop('gx', None); g.pop('gf', None)
games = [g for g in G.values() if keep(g)]
games.sort(key=lambda g: (not g.get('live'), g.get('fin', False), g.get('t', 0)))
for g in games: per_fix(g)
out = {'at': dt.datetime.utcfromtimestamp(NOW).isoformat() + 'Z', 'games': games, 'calls': calls, 'last': last, 'sched': sched, 'log': log[-10:], 'hlx': hlx[-40:], 'hlq': hlq, 'afq': AFQ, 'afdown': bool(globals().get('AF_DOWN'))}
os.makedirs('out', exist_ok=True)
json.dump(out, open('out/live.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('games', len(games), 'live', sum(1 for g in games if g.get('live')), 'calls', calls, 'log', log[-3:])
