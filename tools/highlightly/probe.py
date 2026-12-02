# Highlightly free-plan probe (owner 12/3 00:39 "api-football 보다 더 싸고 데이터도 많은 유료API"):
# checks which of our leagues Highlightly lists and what data a match carries. At most ~45 calls (free plan: 100/day).
# Never prints the key.
import os, json, sys, datetime, urllib.request, urllib.parse, urllib.error, collections
K = os.environ.get('K', '').strip().strip('"\'')
if not K:
    print('NO KEY (secret HIGHLIGHTLY_KEY missing)'); sys.exit(1)
print('keyLen', len(K))
calls = 0
def get(base, path, params=None):
    global calls
    if calls >= 45: return None, 'budget'
    calls += 1
    url = base + path + ('?' + urllib.parse.urlencode(params) if params else '')
    req = urllib.request.Request(url, headers={'x-rapidapi-key': K, 'Accept': 'application/json', 'User-Agent': 'proto-probe/1'})
    try:
        with urllib.request.urlopen(req, timeout=40) as r:
            return r.status, json.loads(r.read().decode('utf-8', 'replace'))
    except urllib.error.HTTPError as e:
        try: body = e.read().decode('utf-8', 'replace')[:300]
        except Exception: body = ''
        return e.code, body
    except Exception as e:
        return -1, str(e)[:200]
def items(j):
    if isinstance(j, dict):
        for k in ('data', 'response', 'results'):
            if isinstance(j.get(k), list): return j[k]
    return j if isinstance(j, list) else []
def lg(m):
    if not isinstance(m, dict): return str(m)[:40]
    L = m.get('league') or {}
    c = m.get('country') or (L.get('country') if isinstance(L, dict) else None) or {}
    return (c.get('name') if isinstance(c, dict) else str(c or '')) + ' / ' + str(L.get('name') if isinstance(L, dict) else L)
kst = datetime.datetime.utcnow() + datetime.timedelta(hours=9)
days = [kst.strftime('%Y-%m-%d')]
S = 'https://sports.highlightly.net'
F = 'https://soccer.highlightly.net'
print('\n== 1. which host works')
st1, j1 = get(S, '/football/matches', {'date': days[0], 'timezone': 'Asia/Seoul', 'limit': 100})
st2, j2 = (0, 'skipped')
print('sports host', st1, (str(j1)[:200] if st1 != 200 else 'ok'))
print('soccer host', st2, (str(j2)[:200] if st2 != 200 else 'ok'))
for j in (j1, j2):
    if isinstance(j, dict):
        meta = {k: v for k, v in j.items() if k not in ('data',)}
        print('meta', json.dumps(meta, ensure_ascii=False)[:400]); break
SB = st1 == 200
def sp(sport, path):  # host + path for a sport
    return (S, '/' + sport + path) if SB else (F if sport == 'football' else S, path if sport == 'football' else '/' + sport + path)
WANT = ['Korea', 'Japan', 'England', 'Spain', 'Italy', 'Germany', 'France', 'Netherlands', 'Portugal', 'Europe', 'Asia', 'World', 'USA', 'Australia', 'Saudi']
first_match = None
for sport in [x for x in os.environ.get('SPORTS', 'football,volleyball,hockey').split(',') if x]:
    print('\n== 2.', sport, 'matches', days)
    C = collections.Counter(); n = 0; st = None
    for d in days:
        off = 0
        for page in range(1):
            base, path = sp(sport, '/matches')
            st, j = get(base, path, {'date': d, 'timezone': 'Asia/Seoul', 'limit': 100, 'offset': off})
            if st != 200: print('  status', st, str(j)[:200]); break
            it = items(j); n += len(it)
            for m in it:
                C[lg(m)] += 1
                if sport == 'football' and first_match is None and any(w in lg(m) for w in ('England', 'Spain', 'Italy', 'Germany', 'Korea', 'Japan')): first_match = m
            if len(it) < 100: break
            off += 100
        if st != 200: break
    print('  matches', n, 'leagues', len(C))
    for k, v in sorted(C.items()):
        if sport != 'football' or any(w in k for w in WANT): print('   ', v, k)
if first_match:
    mid = first_match.get('id')
    print('\n== 3. one football match', mid, lg(first_match), (first_match.get('homeTeam') or {}).get('name'), 'vs', (first_match.get('awayTeam') or {}).get('name'))
    print('  match keys', sorted(first_match.keys()))
    for name, path, params in [('match', '/matches/' + str(mid), None), ('lineups', '/lineups/' + str(mid), None), ('statistics', '/statistics/' + str(mid), None), ('odds', '/odds', {'matchId': mid}), ('h2h', '/head-2-head', {'teamIdOne': (first_match.get('homeTeam') or {}).get('id'), 'teamIdTwo': (first_match.get('awayTeam') or {}).get('id')})]:
        base, p = sp('football', path)
        st, j = get(base, p, params)
        txt = json.dumps(j, ensure_ascii=False) if not isinstance(j, str) else j
        print(' ', name, st, 'len', len(txt))
        if name == 'match' and st == 200:
            m = items(j)[0] if items(j) else j
            print('   keys', sorted(m.keys()) if isinstance(m, dict) else type(m))
            for k in ('predictions', 'prediction', 'injuries', 'forecast', 'venue', 'referee', 'statistics'):
                if isinstance(m, dict) and k in m: print('   ', k, json.dumps(m[k], ensure_ascii=False)[:300])
        if name == 'odds' and st == 200:
            bk = sorted({str((o.get('bookmakerName') or (o.get('bookmaker') or {}).get('name') or '')) for o in items(j)})
            print('   bookmakers', bk[:40])
            print('   sample', txt[:400])
        if name in ('lineups', 'statistics') and st == 200:
            print('   sample', txt[:300])
print('\n== 4. football bookmakers list')
base, p = sp('football', '/bookmakers')
st, j = get(base, p, {'limit': 100})
print(' ', st, sorted(str(b.get('name')) for b in items(j))[:80] if st == 200 else str(j)[:200])
if os.environ.get('EXTRA'):
    print('\n== 5. Korean / Japanese football leagues')
    for cc in ('KR', 'JP'):
        st, j = get(S, '/football/leagues', {'countryCode': cc, 'limit': 100})
        print(' ', cc, st, [str((x.get('name') if isinstance(x, dict) else x)) for x in items(j)][:30] if st == 200 else str(j)[:200])
print('\ncalls used', calls)
