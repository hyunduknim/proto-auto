# R1020 (owner 11/27 05:16 "진행"): Korean basketball (KBL, WKBL), FIBA World Cup qualifiers and Korean volleyball (V-League)
# from api-sports (same key as API-Football; the free plan only answers today and the two days before).
# Called by the apifootball loop every 15 min; it calls the API at most every 30 min per sport (≈50 calls a day per sport,
# under the 100 a day free limit), and once an hour from 00:00 to 03:00 KST it also re-reads yesterday for late finishes.
# usage: python3 aps_kr.py <cache.json> <out.json>     env AF_KEY
import json, os, sys, time, urllib.request, urllib.parse, urllib.error, datetime

KEY = (os.environ.get('AF_KEY') or '').strip().strip('"').strip("'")
cache_p, out_p = sys.argv[1], sys.argv[2]
try:
    C = json.load(open(cache_p))
except Exception:
    C = {}
C.setdefault('games', {})
C.setdefault('last', {})
now = time.time()
kst = datetime.datetime.utcfromtimestamp(now + 9 * 3600)
today = kst.strftime('%Y-%m-%d')
yday = (kst - datetime.timedelta(days=1)).strftime('%Y-%m-%d')
HOST = {'bb': 'https://v1.basketball.api-sports.io', 'vb': 'https://v1.volleyball.api-sports.io'}


def keep(sp, g):
    lg = g.get('league') or {}
    co = g.get('country') or {}
    name = str(lg.get('name') or '')
    cc = str(co.get('name') or '') + ' ' + str(co.get('code') or '')
    if 'Korea' in cc or ' KR' in cc:
        return True
    if sp == 'bb' and 'World Cup' in name:
        return True
    return False


def call(sp, day):
    req = urllib.request.Request(HOST[sp] + '/games?date=' + day + '&timezone=Asia/Seoul', headers={'x-apisports-key': KEY})
    with urllib.request.urlopen(req, timeout=40) as r:
        d = json.load(r)
    if d.get('errors'):
        print(sp, day, 'errors', d.get('errors'))
        return None
    n = 0
    for g in d.get('response') or []:
        if not keep(sp, g):
            continue
        sc = g.get('scores') or {}
        h, a = sc.get('home'), sc.get('away')
        if isinstance(h, dict):
            h, a = h.get('total'), (a or {}).get('total')
        per = None
        if sp == 'vb':
            p = g.get('periods') or {}
            try:
                per = [[int(v.get('home')), int(v.get('away'))] for k, v in p.items() if isinstance(v, dict) and v.get('home') is not None]
            except Exception:
                per = None
        st = g.get('status') or {}
        C['games'][sp + ':' + str(g.get('id'))] = {
            'sp': sp, 'id': g.get('id'), 'lg': (g.get('league') or {}).get('name'), 'co': (g.get('country') or {}).get('name'),
            't': g.get('date'), 'h': (g.get('teams') or {}).get('home', {}).get('name'), 'a': (g.get('teams') or {}).get('away', {}).get('name'),
            'st': st.get('short'), 'hs': h, 'as': a, 'per': per, 'u': int(now)}
        n += 1
    return n


# R1395: the free plan gives 100 calls a day per sport and the live board (live.py, up to about 90) draws on the same 100, so on 12/29 basketball was used up by
# 00:08 and results stopped. This file now asks only when there is something to learn: the day's list once (again every 3 h if it was empty or refused every 29 min),
# then every 29 min from 100 min after a tip-off until every game that has begun is over. About 8 calls a day instead of 48.
def due(sp, day, key):
    last = C['last'].get(key, 0)
    if now - last < 29 * 60:
        return False
    if not C['ans'].get(key):
        return True  # no answer yet today
    G = [g for g in C['games'].values() if g.get('sp') == sp and g.get('src') != 'hl' and kday(g.get('t')) == day]
    if any(g.get('st') not in OVER and now - stamp(g.get('t')) >= 100 * 60 for g in G):
        return True
    return now - last >= 3 * 3600 and not G
OVER = ('FT', 'AOT', 'AP', 'CANC', 'PST', 'POST', 'ABD', 'AWD')
def stamp(t):
    try: return datetime.datetime.fromisoformat(str(t).replace('Z', '+00:00')).timestamp()
    except Exception: return now
def kday(t): return datetime.datetime.utcfromtimestamp(stamp(t) + 9 * 3600).strftime('%Y-%m-%d')
C.setdefault('ans', {})
if KEY:
    for sp in ('bb', 'vb'):
        for day, key in [(today, sp + ':' + today)] + ([(yday, sp + ':y:' + yday)] if kst.hour < 12 else []):  # until noon: the 100 calls come back at 09:00 KST
            if not due(sp, day, key): continue
            try:
                n = call(sp, day)
                print(sp, day, n)
                if n is not None: C['ans'][key] = now
            except Exception as e:
                print(sp, 'fail', str(e)[:120])
            C['last'][key] = now
# R1065 (owner 12/3 16:15 "진행" — Highlightly paid plan): KBL, WKBL and V-League (men/women) results from Highlightly too,
# every loop (15 min) for today, and for yesterday until 03:00 KST. Same record shape, src 'hl'; the site prefers these.
HL = (os.environ.get('HL_KEY') or '').strip().strip('"').strip("'")
def hl_call(sp, day):
    path = {'bb': 'basketball', 'vb': 'volleyball'}[sp]
    q = urllib.parse.urlencode({'date': day, 'timezone': 'Asia/Seoul', 'limit': 100, 'countryName': 'South Korea'})
    req = urllib.request.Request('https://sports.highlightly.net/' + path + '/matches?' + q, headers={'x-rapidapi-key': HL, 'Accept': 'application/json', 'User-Agent': 'proto-auto/1'})
    with urllib.request.urlopen(req, timeout=40) as r:
        d = json.load(r)
    n = 0
    for g in (d.get('data') if isinstance(d, dict) else d) or []:
        lg = str((g.get('league') or {}).get('name') or '')
        st = g.get('state') or {}
        sc = st.get('score') or {}
        desc = str(st.get('description') or '')
        hs = as_ = None
        cur = sc.get('current')
        if isinstance(cur, str) and '-' in cur:
            try:
                hs, as_ = [int(x.strip()) for x in cur.split('-', 1)]
            except Exception:
                hs = as_ = None
        per = None
        if sp == 'vb':
            per = []
            for k in ('firstSet', 'secondSet', 'thirdSet', 'fourthSet', 'fifthSet'):
                v = sc.get(k)
                if isinstance(v, str) and '-' in v:
                    try:
                        per.append([int(x.strip()) for x in v.split('-', 1)])
                    except Exception:
                        pass
        low = desc.lower()
        code = 'FT' if low == 'finished' else ('AOT' if 'finished' in low and ('over' in low or 'ot' in low or 'extra' in low) else ('FT' if 'finished' in low else desc or 'NS'))
        C['games']['hl' + sp + ':' + str(g.get('id'))] = {
            'sp': sp, 'src': 'hl', 'id': g.get('id'), 'lg': lg, 'co': (g.get('country') or {}).get('name'),
            't': g.get('date'), 'h': (g.get('homeTeam') or {}).get('name'), 'a': (g.get('awayTeam') or {}).get('name'),
            'st': code, 'hs': hs, 'as': as_, 'per': per, 'u': int(now),
            # R1111: ids for the team context below (standings, team stats, last five, head-to-head)
            'hid': (g.get('homeTeam') or {}).get('id'), 'aid': (g.get('awayTeam') or {}).get('id'),
            'lid': (g.get('league') or {}).get('id'), 'sea': (g.get('league') or {}).get('season')}
        n += 1
    return n
tmr = (kst + datetime.timedelta(days=1)).strftime('%Y-%m-%d')
C.setdefault('odds', {})


def hl_get(path, params):
    req = urllib.request.Request('https://sports.highlightly.net' + path + '?' + urllib.parse.urlencode(params), headers={'x-rapidapi-key': HL, 'Accept': 'application/json', 'User-Agent': 'proto-auto/1'})
    try:
        with urllib.request.urlopen(req, timeout=40) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        raise Exception('HTTP %s %s' % (e.code, e.read().decode('utf-8', 'replace')[:160]))


# R1074 (owner 12/5 00:31 "진행해보고 전체적으로 검토"): Highlightly prematch odds for KBL, WKBL and V-League (men/women).
# Korean games have no Pinnacle line in our feeds, so the site uses the average of these bookmakers (margin removed per
# bookmaker) as the market chance. Every 30 min for today and tomorrow; ~8 calls a run.
HL_LG = {'bb': ['KBL', 'WKBL Women'], 'vb': ['Volleyball League', 'Volleyball League Women']}


def pair(vals, a, b):
    d = {str(v.get('value')): v.get('odd') for v in vals or [] if isinstance(v, dict)}
    try:
        x, y = float(d.get(a)), float(d.get(b))
    except Exception:
        return None
    if not (x > 1 and y > 1):
        return None
    return (1 / x) / (1 / x + 1 / y)


def hl_odds(sp, day):
    path = {'bb': 'basketball', 'vb': 'volleyball'}[sp]
    seen = 0
    for lgn in HL_LG[sp]:
        off = 0
        for _ in range(4):
            d = hl_get('/' + path + '/odds', {'date': day, 'timezone': 'Asia/Seoul', 'leagueName': lgn, 'limit': 5, 'offset': off})
            D = (d.get('data') if isinstance(d, dict) else d) or []
            for row in D:
                mid = row.get('matchId')
                if mid is None:
                    continue
                ml, pin, tot, spr, books = [], None, {}, {}, set()
                for o in row.get('odds') or []:
                    if str(o.get('type') or 'prematch') != 'prematch':
                        continue
                    mk = str(o.get('market') or '')
                    bk = str(o.get('bookmakerName') or o.get('bookmakerId') or '')
                    vals = o.get('values') or []
                    if mk in ('Moneyline', 'Match Winner', 'Home/Away', 'Winner'):
                        p = pair(vals, 'Home', 'Away')
                        if p is not None:
                            ml.append(p); books.add(bk)
                            if 'pinnacle' in bk.lower():
                                pin = p
                    elif mk.startswith('Total Points ') or mk.startswith('Over/Under '):
                        try:
                            ln = float(mk.split()[-1])
                        except Exception:
                            continue
                        p = pair(vals, 'Over', 'Under')
                        if p is not None:
                            tot.setdefault(str(ln), []).append(p)
                    elif mk.startswith('Spread ') or mk.startswith('Handicap '):
                        try:
                            ln = float(mk.split()[1].split('/')[0])
                        except Exception:
                            continue
                        p = pair(vals, 'Home', 'Away')
                        if p is not None:
                            spr.setdefault(str(ln), []).append(p)
                g = C['games'].get('hl' + sp + ':' + str(mid)) or {}
                av = lambda L: [round(sum(L) / len(L), 4), len(L)]
                C['odds'][sp + ':' + str(mid)] = {
                    'sp': sp, 'id': mid, 'lg': g.get('lg') or lgn, 't': g.get('t'), 'h': g.get('h'), 'a': g.get('a'),
                    'ml': av(ml) if ml else None, 'pin': round(pin, 4) if pin is not None else None, 'books': len(books),
                    'tot': {k: av(v) for k, v in tot.items()}, 'spr': {k: av(v) for k, v in spr.items()}, 'u': int(now)}
                seen += 1
            if len(D) < 5:
                break
            off += 5
    return seen


if HL:
    for sp in ('bb', 'vb'):
        for day in ([today, yday, tmr] if kst.hour < 3 else [today, tmr]):
            try:
                print('hl', sp, day, hl_call(sp, day))
            except Exception as e:
                print('hl', sp, 'fail', str(e)[:120])
    for sp in ('bb', 'vb'):
        for day in (today, tmr):
            k = 'odds:' + sp + ':' + day
            if now - C['last'].get(k, 0) >= 29 * 60:
                try:
                    print('hl odds', sp, day, hl_odds(sp, day))
                except Exception as e:
                    print('hl odds', sp, 'fail', str(e)[:120])
                C['last'][k] = now
# R1111 (owner 12/11 08:11 "그렇게 해줘"): KBL and WKBL team context from Highlightly for the games of today and tomorrow,
# so the 국내농구 pick run reads real numbers instead of week-old news: league table, season record (total/home/away,
# points for/against), each team's last five games and the last meetings between the two. Cached; about 60-120 calls a day.
C.setdefault('ctx', {})
C.setdefault('tc', {})   # per-call cache: key -> {'u': time, 'd': data}
KR_BB = ('KBL', 'WKBL')


def hl_cached(key, ttl, path, params):
    c = C['tc'].get(key)
    if c and now - c.get('u', 0) < ttl:
        return c.get('d')
    d = hl_get(path, params)
    C['tc'][key] = {'u': now, 'd': d}
    return d


def as_list(d):
    if isinstance(d, dict):
        d = d.get('data') if 'data' in d else [d]
    return d if isinstance(d, list) else []


def score_of(m):
    cur = str(((m.get('state') or {}).get('score') or {}).get('current') or '')
    try:
        a, b = [int(x.strip()) for x in cur.split('-', 1)]
        return a, b
    except Exception:
        return None


def brief(m, tid):
    """one finished game from team tid's side: date, opponent, home/away, score, W/L, league"""
    sc = score_of(m)
    desc = str((m.get('state') or {}).get('description') or '').lower()
    if sc is None or 'finished' not in desc:
        return None
    h, a = m.get('homeTeam') or {}, m.get('awayTeam') or {}
    home = h.get('id') == tid
    my, op = (sc[0], sc[1]) if home else (sc[1], sc[0])
    return {'d': str(m.get('date') or '')[:10], 'vs': (a if home else h).get('name'), 'ha': 'H' if home else 'A',
            'sc': '%d-%d' % (my, op), 'r': 'W' if my > op else 'L', 'lg': (m.get('league') or {}).get('name')}


def season_from(day):
    y, mo = int(day[:4]), int(day[5:7])
    return ('%d-09-01' % (y if mo >= 8 else y - 1))


def team_ctx(tid, lid, sea, lgname, day):
    out = {'id': tid}
    try:
        T = as_list(hl_cached('ts:%s' % tid, 6 * 3600, '/basketball/teams/statistics/%s' % tid, {'fromDate': season_from(day), 'timezone': 'Asia/Seoul'}))
        T = [t for t in T if isinstance(t, dict)]
        pick = [t for t in T if t.get('leagueId') == lid] or [t for t in T if str(t.get('leagueName') or '').startswith(lgname)]
        if pick:
            t = sorted(pick, key=lambda x: x.get('season') or 0)[-1]
            row = {}
            for k in ('total', 'home', 'away'):
                v = t.get(k) or {}
                g, p = v.get('games') or {}, v.get('points') or {}
                n = g.get('played') or 0
                row[k] = {'p': n, 'w': g.get('wins'), 'l': g.get('loses'),
                          'pf': round(p.get('scored') / n, 1) if n and p.get('scored') is not None else None,
                          'pa': round(p.get('received') / n, 1) if n and p.get('received') is not None else None}
            out['season'] = row
    except Exception as e:
        out['season_err'] = str(e)[:80]
    try:
        L = [x for x in as_list(hl_cached('l5:%s' % tid, 3 * 3600, '/basketball/last-five-games', {'teamId': tid})) if isinstance(x, dict)]
        L = sorted(L, key=lambda m: str(m.get('date') or ''), reverse=True)
        out['last5'] = [b for b in (brief(m, tid) for m in L) if b][:5]
    except Exception as e:
        out['last5_err'] = str(e)[:80]
    return out


def kr_ctx(day):
    n = 0
    games = [g for g in C['games'].values() if g.get('src') == 'hl' and g.get('sp') == 'bb' and str(g.get('lg') or '').startswith(KR_BB)
             and str(g.get('t') or '')[:10] == day and g.get('hid') and g.get('aid')]
    tables = {}
    for g in games:
        lid, sea = g.get('lid'), g.get('sea')
        if lid and sea and (lid, sea) not in tables:
            try:
                d = hl_cached('st:%s:%s' % (lid, sea), 3 * 3600, '/basketball/standings', {'leagueId': lid, 'season': sea})
                rows = {}
                for grp in (d.get('groups') if isinstance(d, dict) else None) or []:
                    for r in grp.get('standings') or []:
                        t = r.get('team') or {}
                        gp = r.get('gamesPlayed') or 0
                        rows[t.get('id')] = {'pos': r.get('position'), 'w': r.get('wins'), 'l': r.get('loses'), 'gp': gp,
                                             'pf': round(r.get('scoredPoints') / gp, 1) if gp and r.get('scoredPoints') is not None else None,
                                             'pa': round(r.get('receivedPoints') / gp, 1) if gp and r.get('receivedPoints') is not None else None}
                tables[(lid, sea)] = rows
            except Exception as e:
                print('hl ctx standings fail', str(e)[:120])
                tables[(lid, sea)] = {}
    for g in games:
        lgname = 'WKBL' if str(g.get('lg')).startswith('WKBL') else 'KBL'
        tb = tables.get((g.get('lid'), g.get('sea'))) or {}
        h = team_ctx(g['hid'], g.get('lid'), g.get('sea'), lgname, day)
        a = team_ctx(g['aid'], g.get('lid'), g.get('sea'), lgname, day)
        h['table'], a['table'] = tb.get(g['hid']), tb.get(g['aid'])
        h2h = []
        try:
            lo, hi = sorted([g['hid'], g['aid']])
            M = [x for x in as_list(hl_cached('h2h:%s:%s' % (lo, hi), 12 * 3600, '/basketball/head-2-head', {'teamIdOne': lo, 'teamIdTwo': hi})) if isinstance(x, dict)]
            M = sorted(M, key=lambda m: str(m.get('date') or ''), reverse=True)
            h2h = [b for b in (brief(m, g['hid']) for m in M) if b][:6]   # from the home team's side
        except Exception as e:
            print('hl ctx h2h fail', str(e)[:120])
        C['ctx']['bb:' + str(g['id'])] = {'id': g['id'], 'lg': lgname, 't': g.get('t'), 'h': g.get('h'), 'a': g.get('a'),
                                          'home': h, 'away': a, 'h2h': h2h, 'u': int(now)}
        n += 1
    return n


if HL:
    for day in (today, tmr):
        try:
            print('hl ctx', day, kr_ctx(day))
        except Exception as e:
            print('hl ctx fail', str(e)[:120])
# keep four days
cut = now - 4 * 86400
C['ans'] = {k: v for k, v in C['ans'].items() if v >= cut}
# R1395: when Highlightly stops, a game it left unfinished must not stand in the way of the final from the free source, and its odds and team numbers go after 12 hours
C['games'] = {k: v for k, v in C['games'].items() if not (v.get('src') == 'hl' and v.get('st') not in OVER and now - v.get('u', 0) > 45 * 60 and now > stamp(v.get('t')))}
for k in ('odds', 'ctx'): C[k] = {i: v for i, v in C[k].items() if now - v.get('u', 0) < 12 * 3600}
C['games'] = {k: v for k, v in C['games'].items() if v.get('u', 0) >= cut}
C['last'] = {k: v for k, v in C['last'].items() if v >= cut}
C['odds'] = {k: v for k, v in C['odds'].items() if v.get('u', 0) >= cut}
C['ctx'] = {k: v for k, v in C['ctx'].items() if v.get('u', 0) >= cut}
C['tc'] = {k: v for k, v in C['tc'].items() if v.get('u', 0) >= now - 86400}
json.dump(C, open(cache_p, 'w'))
json.dump({'at': datetime.datetime.utcfromtimestamp(now).isoformat() + 'Z', 'games': sorted(C['games'].values(), key=lambda g: str(g.get('t'))), 'odds': sorted(C['odds'].values(), key=lambda g: str(g.get('t'))), 'ctx': sorted(C['ctx'].values(), key=lambda g: str(g.get('t')))}, open(out_p, 'w'), ensure_ascii=False)
print('aps games', len(C['games']))
