#!/usr/bin/env python3
"""R1440 (형님 12/30 02:36 "경기력분석에 경기변수,축구같은경우 경고 코너킥까지 만들어줘"): what can swing a game, from free public pages only (no key, so it goes on after the paid plan ends).
  축구  ESPN month boards: corners, cards, fouls and goal minutes of each team's last 10 finished games in any competition ESPN lists, the games around this one, and the league's own averages
        Open-Meteo: the forecast at kick-off for the town of the ground (ESPN names the town)
  하키  ESPN month boards: overtime, one-goal games, third period, days in a row
Only counted numbers: a game without its box score is left out, and a team with fewer than 4 such games gets no row. K리그 and J2리그 are not on ESPN. usage: game_var.py cache.json out.json"""
import calendar, datetime, json, os, re, sys, time, urllib.parse
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from espn_soccer import fetch, many, short, table
API = 'https://site.api.espn.com/apis/site/v2/sports/'
LAST, MIN, DAYS, AHEAD = 10, 4, 130, 48
UTC = datetime.timezone.utc

def ts(s): return datetime.datetime.fromisoformat(s.replace('Z', '+00:00')).timestamp()
def num(x):
    try: return float(x)
    except (TypeError, ValueError): return None
def minute(d):
    """'90'+4'' → (90, 4); '34'' → (34, 0)"""
    m = re.match(r"(\d+)'?(?:\+(\d+))?", str((d.get('clock') or {}).get('displayValue') or ''))
    return (int(m.group(1)), int(m.group(2) or 0)) if m else None

def soccer(e, slug):
    """one game in a few numbers, or None when the two teams cannot be read"""
    c = (e.get('competitions') or [{}])[0]; T = {x.get('homeAway'): x for x in c.get('competitors') or []}
    if 'home' not in T or 'away' not in T: return None
    ids = [str(T[s]['team'].get('id')) for s in ('home', 'away')]; ty = (e.get('status') or {}).get('type') or {}
    a = ((c.get('venue') or e.get('venue') or {}).get('address') or {})
    o = {'i': str(e['id']), 't': int(ts(e['date'])), 'l': slug, 'h': ids[0], 'a': ids[1], 'hn': short(T['home']['team'].get('displayName')), 'an': short(T['away']['team'].get('displayName')), 'x': str(ty.get('name') or '')}
    if not ty.get('completed'): o['v'] = [a.get('city'), a.get('country')]; return o
    if not re.search('FULL|FINAL', o['x']): return o
    o['s'] = [num(T[s].get('score')) for s in ('home', 'away')]
    st = [{x.get('name'): num(x.get('displayValue')) for x in T[s].get('statistics') or []} for s in ('home', 'away')]
    # a real box score has shots and fouls; a page of zeros is a game ESPN did not count
    if all(z.get('wonCorners') is not None and z.get('foulsCommitted') is not None for z in st) and sum((z.get('totalShots') or 0) + (z.get('foulsCommitted') or 0) for z in st) > 5:
        D = [d for d in c.get('details') or [] if not d.get('shootout')]; k = lambda key, i: sum(1 for d in D if d.get(key) and str((d.get('team') or {}).get('id')) == ids[i])
        o['c'] = [int(z['wonCorners']) for z in st]; o['f'] = [int(z['foulsCommitted']) for z in st]; o['y'] = [k('yellowCard', 0), k('yellowCard', 1)]; o['r'] = [k('redCard', 0), k('redCard', 1)]
        G = [(minute(d), ids.index(str((d.get('team') or {}).get('id')))) for d in D if d.get('scoringPlay') and str((d.get('team') or {}).get('id')) in ids]
        # goal minutes only when they add up to the final score
        if all(g[0] for g in G) and [sum(1 for g in G if g[1] == i) for i in (0, 1)] == o['s']: o['g'] = [[g[0][0], g[1]] for g in sorted(G)]
    return o

def hockey(e, slug):
    c = (e.get('competitions') or [{}])[0]; T = {x.get('homeAway'): x for x in c.get('competitors') or []}
    if 'home' not in T or 'away' not in T: return None
    ty = (e.get('status') or {}).get('type') or {}; nm = lambda s: str(T[s]['team'].get('displayName'))
    o = {'i': str(e['id']), 't': int(ts(e['date'])), 'l': slug, 'h': str(T['home']['team'].get('id')), 'a': str(T['away']['team'].get('id')), 'hn': nm('home'), 'an': nm('away'), 'x': str(ty.get('name') or ''), 'k': (e.get('season') or {}).get('type')}
    if ty.get('completed') and re.search('FINAL', o['x']):
        o['s'] = [num(T[s].get('score')) for s in ('home', 'away')]
        P = [[num(q.get('value', q.get('displayValue'))) for q in T[s].get('linescores') or []] for s in ('home', 'away')]
        if min(map(len, P)) >= 3: o['p'] = P; o['ot'] = int(max(int((e.get('status') or {}).get('period') or 3), max(map(len, P))) > 3)
    return o

def boards(C, now, slugs, days, kind, conv):
    """month boards, kept as small rows: a month that is over is asked once, this month every 2 hours"""
    B = C.setdefault(kind, {}); d0 = datetime.datetime.fromtimestamp(now - days * 86400, UTC); d1 = datetime.datetime.fromtimestamp(now + 6 * 86400, UTC); M = []; y, m = d0.year, d0.month
    while (y, m) <= (d1.year, d1.month): M.append((y, m)); y, m = (y + 1, 1) if m == 12 else (y, m + 1)
    want = []
    for s in slugs:
        for y, m in M:
            k = '%s %d%02d' % (s, y, m); e = B.get(k); end = datetime.datetime(y, m, calendar.monthrange(y, m)[1], tzinfo=UTC).timestamp() + 2 * 86400
            if not e or (e['at'] < end and now - e['at'] > (7200 if e['ev'] else 6 * 3600)): want.append((k, API + s + '/scoreboard?dates=%d%02d&limit=400' % (y, m), s))
    got = many([u for _, u, _ in want])
    for k, u, s in want:
        j = got.get(u)
        if j is None:
            # no board for that month (400/404): asked again later, never filled with anything
            B.setdefault(k, {'at': now - 5400, 'ev': []}); continue
        B[k] = {'at': now, 'ev': [x for x in (conv(e, s) for e in j.get('events') or []) if x]}
    keep = {'%s %d%02d' % (s, y, m) for s in slugs for y, m in M}
    for k in list(B):
        if k not in keep: del B[k]
    print(kind, 'asked', len(want), 'missing', sum(1 for _, u, _ in want if got.get(u) is None)); return {x['i']: x for v in B.values() for x in v['ev']}

r1 = lambda v: round(v * 10) / 10 if v is not None else None
avg = lambda L: sum(L) / len(L) if L else None
def side(L, tid, i): return L[i] if tid == 0 else L[1 - i]

def team(E, tid, t):
    """the numbers of one side before kick-off t"""
    P = sorted((x for x in E.get(tid, []) if x['t'] < t - 3600 and 's' in x), key=lambda x: -x['t']); W = lambda x: 0 if x['h'] == tid else 1
    B = [x for x in P if 'c' in x and t - x['t'] < DAYS * 86400][:LAST]; o = {}
    if len(B) >= MIN:
        o.update(n=len(B), c=[r1(avg([x['c'][W(x)] for x in B])), r1(avg([x['c'][1 - W(x)] for x in B]))], c10=sum(1 for x in B if sum(x['c']) >= 10),
                 y=[r1(avg([x['y'][W(x)] for x in B])), r1(avg([x['y'][1 - W(x)] for x in B]))], r=[sum(x['r'][W(x)] for x in B), sum(x['r'][1 - W(x)] for x in B)], f=r1(avg([x['f'][W(x)] for x in B])))
    G = [x for x in P if 'g' in x and t - x['t'] < DAYS * 86400][:LAST]
    if len(G) >= MIN:
        res = lambda L: [sum(1 for x in L if x['s'][W(x)] > x['s'][1 - W(x)]), sum(1 for x in L if x['s'][0] == x['s'][1]), sum(1 for x in L if x['s'][W(x)] < x['s'][1 - W(x)])]
        F = [x for x in G if x['g']]; o['gn'] = len(G); o['fg'] = res([x for x in F if x['g'][0][1] == W(x)]); o['fc'] = res([x for x in F if x['g'][0][1] != W(x)])
        lt = lambda own: sum(1 for x in G for g in x['g'] if 76 <= g[0] <= 90 and (g[1] == W(x)) == own); o['lt'] = [lt(True), lt(False)]
    o['g14'] = sum(1 for x in P if t - x['t'] <= 14 * 86400)
    nx = sorted((x for x in E.get(tid, []) if t + 3600 < x['t'] <= t + 5 * 86400 and 's' not in x and not re.search('POSTPON|CANCEL|ABANDON', x['x'])), key=lambda x: x['t'])
    if nx: o['nx'] = [round((nx[0]['t'] - t) / 86400, 1), nx[0]['l'].split('/')[1], nx[0]['an'] if nx[0]['h'] == tid else nx[0]['hn']]
    return o

def nhl_team(E, tid, t):
    P = sorted((x for x in E.get(tid, []) if x['t'] < t - 3600 and 'p' in x and x.get('k') in (2, 3)), key=lambda x: -x['t']); W = lambda x: 0 if x['h'] == tid else 1; B = P[:LAST]
    if len(B) < MIN: return None
    res = lambda L: [sum(1 for x in L if x['s'][W(x)] > x['s'][1 - W(x)]), sum(1 for x in L if x['s'][W(x)] < x['s'][1 - W(x)])]
    return {'n': len(B), 'ot': res([x for x in B if x['ot']]), 'one': res([x for x in B if abs(x['s'][0] - x['s'][1]) == 1]), 'p1': [int(sum(x['p'][W(x)][0] for x in B)), int(sum(x['p'][1 - W(x)][0] for x in B))],
            'p3': [int(sum(x['p'][W(x)][2] for x in B)), int(sum(x['p'][1 - W(x)][2] for x in B))], 'b2b': int(bool(B) and t - B[0]['t'] < 30 * 3600), 'g7': sum(1 for x in P if t - x['t'] <= 7 * 86400), 'r': res(B)}

UK = {'England', 'Scotland', 'Wales', 'Northern Ireland'}
CN = {'USA': 'United States', 'Korea Republic': 'South Korea', 'Türkiye': 'Turkey', 'China PR': 'China', 'Czechia': 'Czech Republic', 'Republic of Ireland': 'Ireland', 'UAE': 'United Arab Emirates', 'Holland': 'Netherlands'}
def place(C, v):
    """the ground's town → [lat, lon], only when name and country both fit one place"""
    if not v or not v[0] or not v[1]: return None
    P = C.setdefault('geo', {}); k = '|'.join(map(str, v))
    if k in P: return P[k]
    p = [z.strip() for z in str(v[0]).split(',')]; j = fetch('https://geocoding-api.open-meteo.com/v1/search?count=10&language=en&format=json&name=' + urllib.parse.quote(p[0]))
    if j is None: return None
    cc = CN.get(v[1], v[1]); f = lambda s: re.sub('[^a-z]', '', str(s or '').lower()); hit = None
    for r in j.get('results') or []:
        if not str(r.get('feature_code') or '').startswith('PPL') or f(r.get('name')) != f(p[0]): continue
        if (r.get('country') == 'United Kingdom' and r.get('admin1') == cc) if cc in UK else (f(r.get('country')) in f(cc) or f(cc) in f(r.get('country'))) and r.get('country'):
            if len(p) > 1 and cc == 'United States' and f(r.get('admin1')) != f(p[1]): continue
            hit = [round(r['latitude'], 2), round(r['longitude'], 2)]; break
    P[k] = hit; return hit

def weather(C, now, fx):
    """temperature, chance and amount of rain, wind over the two hours of play; kept 3 hours"""
    W = C.setdefault('wx', {}); L = [(f, place(C, f.pop('v', None))) for f in fx]; q = {}
    for f, p in L:
        if p and not (W.get(f['i']) and now - W[f['i']]['at'] < 3 * 3600):
            q[f['i']] = 'https://api.open-meteo.com/v1/forecast?latitude=%s&longitude=%s&hourly=temperature_2m,precipitation,precipitation_probability,snowfall,wind_speed_10m,wind_gusts_10m&wind_speed_unit=ms&timeformat=unixtime&timezone=UTC&forecast_days=4' % tuple(p)
    got = many(q.values())
    for f, p in L:
        H = (got.get(q.get(f['i'])) or {}).get('hourly') if f['i'] in q else None
        if H:
            t0 = f['t'] // 3600 * 3600; I = [i for i, t in enumerate(H['time']) if t0 <= t <= t0 + 2 * 3600]; g = lambda k: [H[k][i] for i in I if H[k][i] is not None]
            if len(I) == 3 and g('temperature_2m') and g('wind_speed_10m'): W[f['i']] = {'at': now, 'w': [round(avg(g('temperature_2m'))), round(sum(g('precipitation')), 1), max(g('precipitation_probability') or [0]), round(sum(g('snowfall')), 1), round(max(g('wind_speed_10m'))), round(max(g('wind_gusts_10m') or [0]))]}
        w = W.get(f['i'])
        if w and now - w['at'] < 9 * 3600: f['w'] = w['w']
    C['wx'] = {k: v for k, v in W.items() if now - v['at'] < 2 * 86400}

def index(X):
    E = {}
    for x in X.values():
        for z in (x['h'], x['a']): E.setdefault(z, []).append(x)
    return E

def build(C, now):
    X = boards(C, now, ['soccer/' + s for s in table()], DAYS, 'soccer', soccer); E = index(X); fx = []; LG = {}
    for x in sorted(X.values(), key=lambda x: x['t']):
        if not now - 3 * 3600 <= x['t'] <= now + AHEAD * 3600 or re.search('POSTPON|CANCEL|ABANDON', x['x']): continue
        f = {'id': int(x['i']), 'i': x['i'], 't': x['t'], 'l': x['l'].split('/')[1], 'h': x['hn'], 'a': x['an'], 'H': team(E, x['h'], x['t']), 'A': team(E, x['a'], x['t']), 'v': x.get('v')}
        if x['l'] not in LG:
            B = [z for z in X.values() if z['l'] == x['l'] and 'c' in z]; LG[x['l']] = [len(B), r1(avg([sum(z['c']) for z in B])), r1(avg([sum(z['y']) for z in B]))] if len(B) >= 20 else None
        f['L'] = LG[x['l']]; fx.append(f)
    try: weather(C, now, fx)
    except Exception as e: print('weather', repr(e)[:120])
    for f in fx: f.pop('v', None); f.pop('i'); f['t'] *= 1000
    Y = boards(C, now, ['hockey/nhl'], 45, 'nhl', hockey); E = index(Y); nhl = []
    for x in sorted(Y.values(), key=lambda x: x['t']):
        if now - 3 * 3600 <= x['t'] <= now + AHEAD * 3600:
            h, a = nhl_team(E, x['h'], x['t']), nhl_team(E, x['a'], x['t'])
            if h and a: nhl.append({'t': x['t'] * 1000, 'h': x['hn'], 'a': x['an'], 'H': h, 'A': a})
    print('fixtures', len(fx), 'with corners', sum(1 for f in fx if 'c' in f['H'] and 'c' in f['A']), 'with weather', sum(1 for f in fx if 'w' in f), 'nhl', len(nhl))
    return {'at': datetime.datetime.fromtimestamp(now, UTC).isoformat(timespec='seconds'), 'fx': fx, 'nhl': nhl}

if __name__ == '__main__':
    try: C = json.load(open(sys.argv[1]))
    except Exception: C = {}
    J = build(C, time.time())
    json.dump(C, open(sys.argv[1], 'w'), separators=(',', ':'), ensure_ascii=False)
    if J['fx'] or J['nhl']:
        json.dump(J, open(sys.argv[2] + '.new', 'w'), separators=(',', ':'), ensure_ascii=False); os.replace(sys.argv[2] + '.new', sys.argv[2])
