#!/usr/bin/env python3
"""R1395 (형님 12/29 08:13 "연장 안함 인제 유료 API는 한개로만 하는걸로"): the soccer summary from free sources, written in the same shape af_soccer.py uses,
so the site keeps reading one file. Used by af_soccer.py whenever API-Football's paid plan is over, refuses or does not answer.
  fixtures, starting XI with formation, regulars missing, goals home/away, form   ESPN's public pages (no key)
  결장·징계                                                                         EPL only: the league's own fantasy game list (no key)
Not available for free, and said so instead of left empty: 결장 명단 of the other leagues (injNA), API-Football's own 1X2 prediction."""
import ast, datetime, json, os, re, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__))
KST = datetime.timezone(datetime.timedelta(hours=9))
SITE = 'https://site.api.espn.com/apis/site/v2/sports/soccer/'
FPL = 'https://fantasy.premierleague.com/api/bootstrap-static/'

def table():
    """the one league table, kept in live.py: {ESPN board: [API-Football league id, name, country]}"""
    s = open(os.path.join(HERE, '..', 'live', 'live.py'), encoding='utf-8').read()
    return ast.literal_eval(re.search(r'ESPN_LG\s*=\s*(\{.*?\]\})', s, re.S).group(1))

def fetch(url):
    for i in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'accept': 'application/json', 'user-agent': 'proto-auto/1.0'}), timeout=30) as r:
                return json.loads(r.read().decode('utf-8', 'replace'))
        except Exception as e:
            err = e
            if getattr(e, 'code', 0) in (400, 404): break
            time.sleep(1 + i)
    print('espn miss', url.split('/soccer/')[-1][:60], str(err)[:40]); return None

def many(urls):
    urls = list(dict.fromkeys(urls))
    with ThreadPoolExecutor(8) as ex: return dict(zip(urls, ex.map(fetch, urls)))

def short(n):
    """'Brisbane Roar FC' → 'Brisbane Roar', the way API-Football wrote it: the site matches Korean team names against this one"""
    return re.sub(r'\s+(FC|AFC|CF|SC)$', '', str(n or '')) if len(str(n or '').split()) > 2 else n

def stats_of(a):
    return {x.get('name'): float(x.get('value') or 0) for c in ((((a.get('statistics') or {}).get('splits') or {}).get('categories')) or []) for x in c.get('stats') or []}

def epl_absent(cache, now, tid_of):
    """{ESPN team id: rows} for the Premier League, or None when the list cannot be read. A list read more than 12 hours ago is not used."""
    e = cache.get('fpl') or {}
    if now - e.get('at', 0) >= 1700:
        d = fetch(FPL)
        if d and d.get('elements') and d.get('teams'):
            T, most = {t['id']: t['name'] for t in d['teams']}, {}
            for p in d['elements']: most[p['team']] = max(most.get(p['team'], 0), int(p.get('starts') or 0))
            R = {}
            for p in d['elements']:
                st, news, ch = p.get('status'), str(p.get('news') or ''), p.get('chance_of_playing_next_round')
                if st not in ('i', 'd', 's') or ch == 100: continue  # 'u'/'n' = left the club or out on loan
                why = 'Suspended' if st == 's' else 'Illness' if re.search(r'ill|virus|sick', news, re.I) else 'Injury'
                row = [p.get('web_name') or p.get('second_name'), 'Questionable' if st == 'd' and ch not in (0,) else 'Missing Fixture', why, 'fpl%s' % p.get('id')]
                s = int(p.get('starts') or 0)
                if most[p['team']] and s >= .6 * most[p['team']]: row.append({'key': 1, 'st': s, 'g': p.get('goals_scored') or 0, 'a': p.get('assists') or 0})
                R.setdefault(T[p['team']], []).append(row)
            for v in R.values(): v.sort(key=lambda r: (len(r) < 5, r[1] != 'Missing Fixture'))
            e = cache['fpl'] = {'at': now, 'teams': sorted(T.values()), 'rows': R}
    if not e.get('teams') or now - e.get('at', 0) > 12 * 3600: return None
    return {tid: e['rows'].get(n, []) for tid, n in tid_of(e['teams']).items()}

FPLN = {'spurs': 'tottenham hotspur', 'man city': 'manchester city', 'man utd': 'manchester united', "nott'm forest": 'nottingham forest', 'wolves': 'wolverhampton wanderers'}
def epl_names(espn):
    """ESPN team names → the short names of the fantasy list; a name that fits two teams or none is left out"""
    def f(names):
        o = {}
        for tid, en in espn.items():
            w = lambda n: FPLN.get(n.lower(), n.lower())
            hit = [n for n in names if en.lower() == w(n) or en.lower().startswith(w(n) + ' ') or en.lower().endswith(' ' + w(n))]
            if len(hit) == 1: o[tid] = hit[0]
        return o
    return f

def build(cache, now=None):
    now = now or time.time(); C = cache.setdefault('espn', {}); LG = table(); fx = {}
    fresh = lambda e, h: bool(e) and now - e.get('at', 0) < h * 3600
    # fixtures: every board for the days that hold now-3h … now+40h (ESPN files a game under the US date); days without a game are asked again every 3 hours
    days = sorted({datetime.datetime.fromtimestamp(now + h * 3600, datetime.timezone.utc).strftime('%Y%m%d') for h in (-9, 0, 16, 40)})
    B = C.setdefault('bd', {}); want = [(s, d) for s in LG for d in days if not fresh(B.get(s + d), .2 if (B.get(s + d) or {}).get('ev') else 3)]
    got = many([SITE + s + '/scoreboard?dates=' + d for s, d in want])
    for s, d in want:
        j = got.get(SITE + s + '/scoreboard?dates=' + d)
        if j is None: continue
        ev = []
        for e in j.get('events') or []:
            cs = ((e.get('competitions') or [{}])[0]).get('competitors') or []; T = {c.get('homeAway'): c.get('team') or {} for c in cs}
            if 'home' in T and 'away' in T: ev.append([str(e['id']), e['date'], short(T['home'].get('displayName')), short(T['away'].get('displayName')), str(T['home'].get('id')), str(T['away'].get('id')), ((e.get('status') or {}).get('type') or {}).get('name') or ''])
        B[s + d] = {'at': now, 'ev': ev}
    ok = sum(1 for s in LG for d in days if fresh(B.get(s + d), 6))
    for s, (lid, name, cc) in LG.items():
        for d in days:
            if not fresh(B.get(s + d), 6): continue
            for eid, date, h, a, hid, aid, st in B[s + d]['ev']:
                t = datetime.datetime.fromisoformat(date.replace('Z', '+00:00')).timestamp()
                if not now - 3 * 3600 <= t <= now + 40 * 3600 or re.search('POSTPON|CANCEL|ABANDON', st): continue
                fx[eid] = {'id': int(eid), 't': int(t * 1000), 'lg': name, 'lgid': lid, 'cc': cc, 'h': h, 'a': a, 'hid': hid, 'aid': aid, 'src': 'espn', 'slug': s,
                           'st': 'NS' if 'SCHED' in st else 'FT' if re.search('FULL|FINAL', st) else 'LIVE', 'inj': {'h': [], 'a': []}, 'injNA': True, 'lu': None}
    near = [g for g in fx.values() if now - 3 * 3600 < g['t'] / 1000 < now + 30 * 3600]
    # starting XI from 75 minutes before kick-off, kept once both are out
    LU = C.setdefault('lu', {}); due = [g for g in fx.values() if str(g['id']) not in LU and now - 2 * 3600 < g['t'] / 1000 < now + 75 * 60]
    got = many([SITE + g['slug'] + '/summary?event=' + str(g['id']) for g in due])
    for g in due:
        lu = {}
        for r in (got.get(SITE + g['slug'] + '/summary?event=' + str(g['id'])) or {}).get('rosters') or []:
            xi = [p for p in r.get('roster') or [] if p.get('starter') is True and (p.get('athlete') or {}).get('id')]; tid = str((r.get('team') or {}).get('id'))
            if len(xi) == 11 and tid in (g['hid'], g['aid']): lu['h' if tid == g['hid'] else 'a'] = {'f': r.get('formation'), 'xi': [p['athlete'].get('displayName') for p in xi], 'ids': [str(p['athlete']['id']) for p in xi]}
        if len(lu) == 2: LU[str(g['id'])] = lu
    # who the regulars are (started 60% of the most-used player's games — the rule af_soccer.py uses) and goals per home/away game with the last five results
    R, S = C.setdefault('ros', {}), C.setdefault('sch', {}); q = {}
    for g in near:
        for tid in (g['hid'], g['aid']):
            k = g['slug'] + ':' + tid
            # R1395c: ESPN counts a game in the season numbers while it is still being played (12/29 Melbourne Victory: 5 starts of 8 read as 5 of 9, so a missing
            # regular was not called one). The numbers from before the line-ups are kept, and a first read after kick-off takes that game's XI back out.
            if not fresh(R.get(k), 20 if now < g['t'] / 1000 - 75 * 60 else 72): q[SITE + g['slug'] + '/teams/' + tid + '/roster'] = ('r', k)
            if not fresh(S.get(k), 12): q[SITE + g['slug'] + '/teams/' + tid + '/schedule'] = ('s', k)
    got = many(list(q)[:240])
    for u, j in got.items():
        w, k = q[u]
        if j is None: continue
        if w == 'r':
            P = {}; tid = k.split(':')[1]; on = {i for g in near if g['t'] / 1000 <= now and tid in (g['hid'], g['aid']) for i in (LU.get(str(g['id'])) or {}).get('h' if tid == g['hid'] else 'a', {}).get('ids', [])}
            for a in j.get('athletes') or []:
                z = stats_of(a); n = int(z.get('appearances', 0) - z.get('subIns', 0)) - (str(a.get('id')) in on)
                if n > 0: P[str(a.get('id'))] = [a.get('displayName'), n]
            mx = max([v[1] for v in P.values()] or [0]); R[k] = {'at': now, 'n': mx, 'key': {i: v for i, v in P.items() if v[1] >= .6 * mx} if mx else {}}
        else:
            tid, L = k.split(':')[1], []
            for e in j.get('events') or []:
                c = (e.get('competitions') or [{}])[0]; st = ((c.get('status') or {}).get('type') or {}).get('name') or ''
                me = next((x for x in c.get('competitors') or [] if str((x.get('team') or {}).get('id')) == tid), None); op = next((x for x in c.get('competitors') or [] if x is not me), None)
                try: gf, ga = float(me['score']['value']), float(op['score']['value'])
                except Exception: continue
                if re.search('FULL|FINAL', st): L.append([e.get('date') or '', me.get('homeAway') == 'home', gf, ga])
            L.sort(); av = lambda H, i: (lambda v: round(sum(v) / len(v), 2) if v else 0)([x[i] for x in L if x[1] == H])
            S[k] = {'at': now, 'form': ''.join('W' if x[2] > x[3] else 'L' if x[2] < x[3] else 'D' for x in L[-5:]), 'gf': [av(True, 2), av(False, 2)], 'ga': [av(True, 3), av(False, 3)], 'pl': [sum(1 for x in L if x[1]), sum(1 for x in L if not x[1])]}
    for g in near:
        for sd, tid in (('h', g['hid']), ('a', g['aid'])):
            r, s = R.get(g['slug'] + ':' + tid), S.get(g['slug'] + ':' + tid)
            if r: g.setdefault('key', {})[sd] = {'n': r['n'], 'ids': list(r['key'])[:16]}
            if s: g.setdefault('ts', {})[sd] = {k: v for k, v in s.items() if k != 'at'}
    for g in fx.values():
        lu = LU.get(str(g['id']))
        if not lu: continue
        g['lu'] = json.loads(json.dumps(lu))
        for sd, tid in (('h', g['hid']), ('a', g['aid'])):
            r = R.get(g['slug'] + ':' + tid)
            # a cup side with only a game or two behind it has no regulars yet, so nobody is called missing
            if r and r['n'] >= 3: g['lu'][sd]['miss'] = [v[0] for i, v in r['key'].items() if i not in lu[sd]['ids']][:8]
    epl = [g for g in fx.values() if g['slug'] == 'eng.1']
    if epl:
        ab = epl_absent(C, now, epl_names({t: n for g in epl for t, n in ((g['hid'], g['h']), (g['aid'], g['a']))}))
        for g in epl:
            if ab is None or g['hid'] not in ab or g['aid'] not in ab: continue
            g['inj'] = {'h': ab[g['hid']], 'a': ab[g['aid']]}; g['injNA'] = False; g['injSrc'] = 'EPL 공식'
    C['bd'] = {k: v for k, v in B.items() if now - v['at'] < 86400}
    for n in ('ros', 'sch'): C[n] = {k: v for k, v in C[n].items() if now - v['at'] < 3 * 86400}
    C['lu'] = {k: v for k, v in LU.items() if k in fx}
    print('espn soccer: boards', ok, '/', len(LG) * len(days), 'fixtures', len(fx), 'lineups', sum(1 for g in fx.values() if g['lu']), 'with 결장', sum(1 for g in fx.values() if not g['injNA']))
    return {'at': datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'), 'calls': 0, 'src': 'espn', 'ok': ok >= len(LG), 'fx': sorted(fx.values(), key=lambda g: g['t'])}
