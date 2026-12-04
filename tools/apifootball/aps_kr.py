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
        return 0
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


if KEY:
    for sp in ('bb', 'vb'):
        last = C['last'].get(sp + ':' + today, 0)
        if now - last >= 29 * 60:
            try:
                print(sp, today, call(sp, today))
            except Exception as e:
                print(sp, 'fail', str(e)[:120])
            C['last'][sp + ':' + today] = now
        if kst.hour < 3:
            last = C['last'].get(sp + ':y:' + yday, 0)
            if now - last >= 59 * 60:
                try:
                    print(sp, yday, call(sp, yday))
                except Exception as e:
                    print(sp, 'fail', str(e)[:120])
                C['last'][sp + ':y:' + yday] = now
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
            'st': code, 'hs': hs, 'as': as_, 'per': per, 'u': int(now)}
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
        for _ in range(3):
            d = hl_get('/' + path + '/odds', {'date': day, 'timezone': 'Asia/Seoul', 'leagueName': lgn, 'limit': 100, 'offset': off})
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
            if len(D) < 100:
                break
            off += 100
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
# keep four days
cut = now - 4 * 86400
C['games'] = {k: v for k, v in C['games'].items() if v.get('u', 0) >= cut}
C['last'] = {k: v for k, v in C['last'].items() if v >= cut}
C['odds'] = {k: v for k, v in C['odds'].items() if v.get('u', 0) >= cut}
json.dump(C, open(cache_p, 'w'))
json.dump({'at': datetime.datetime.utcfromtimestamp(now).isoformat() + 'Z', 'games': sorted(C['games'].values(), key=lambda g: str(g.get('t'))), 'odds': sorted(C['odds'].values(), key=lambda g: str(g.get('t')))}, open(out_p, 'w'), ensure_ascii=False)
print('aps games', len(C['games']))
