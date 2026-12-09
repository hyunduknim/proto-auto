# R1088 (owner 12/9 11:10 "진행" — use the paid Highlightly plan more): adds Highlightly's own soccer prediction (home/draw/away %),
# confirmed line-ups (formation + XI, from ~100 min before kick-off) and news headlines to every fixture in af_soccer.json.
# Matching: same kick-off (±20 min) and team-name overlap; youth/women/reserve sides never match a senior side.
# Calls are cached (match list per date 3 h, prediction/news 6 h, line-ups until 11 names arrive), at most 80 per run.
# usage: python3 hl_soccer.py <cache.json> <af_soccer.json>   (rewrites af_soccer.json in place; never prints the key)
import os, sys, json, re, time, datetime, urllib.request, urllib.parse, urllib.error
K = os.environ.get('HL_KEY', '').strip().strip('"\'')
CACHE, AF = sys.argv[1], sys.argv[2]
BASE = 'https://sports.highlightly.net/football'
calls = 0
def get(path, params=None):
    global calls
    if calls >= 80: return None
    calls += 1
    url = BASE + path + ('?' + urllib.parse.urlencode(params) if params else '')
    req = urllib.request.Request(url, headers={'x-rapidapi-key': K, 'Accept': 'application/json', 'User-Agent': 'proto-auto/1'})
    try:
        with urllib.request.urlopen(req, timeout=40) as r: return json.loads(r.read().decode('utf-8', 'replace'))
    except urllib.error.HTTPError as e:
        print('hl http', e.code, path); return None
    except Exception as e:
        print('hl err', str(e)[:80], path); return None
def items(j):
    if isinstance(j, dict) and isinstance(j.get('data'), list): return j['data']
    return j if isinstance(j, list) else []
STOP = {'fc', 'cf', 'sc', 'ac', 'afc', 'cd', 'club', 'de', 'sv', 'fk', 'sk', 'if', 'bk', 'the', 'calcio', 'ud', 'rc', 'ss', 'as', 'us', 'sd'}
YOUTH = re.compile(r'\b(u1[5-9]|u2[0-3]|women|w|ii|b|reserves?|youth)\b', re.I)
def toks(n):
    n = re.sub(r'[^a-z0-9 ]', ' ', str(n or '').lower().replace('ü', 'u').replace('ö', 'o').replace('é', 'e').replace('á', 'a').replace('ó', 'o').replace('í', 'i').replace('ã', 'a').replace('ç', 'c'))
    return [t for t in n.split() if t and t not in STOP]
def sim(a, b):
    if bool(YOUTH.search(str(a))) != bool(YOUTH.search(str(b))): return 0
    A, B = toks(a), toks(b)
    if not A or not B: return 0
    k = sum(1 for t in A if any(t == u or (len(t) >= 4 and len(u) >= 4 and (t.startswith(u) or u.startswith(t))) for u in B))
    return k / min(len(A), len(B))
def pct(v):
    try: return round(float(str(v).replace('%', '')) / 100, 4)
    except Exception: return None
def iso_ms(s):
    try: return int(datetime.datetime.fromisoformat(str(s).replace('Z', '+00:00')).timestamp() * 1000)
    except Exception: return None
try: C = json.load(open(CACHE))
except Exception: C = {}
C.setdefault('days', {}); C.setdefault('m', {})
if not K: print('hl_soccer: no key'); sys.exit(0)
try: D = json.load(open(AF))
except Exception: print('hl_soccer: no af file'); sys.exit(0)
now = int(time.time() * 1000)
fx = [f for f in D.get('fx') or [] if isinstance(f.get('t'), (int, float)) and now - 3 * 3600e3 <= f['t'] <= now + 36 * 3600e3]
days = sorted({(datetime.datetime.utcfromtimestamp(f['t'] / 1000) + datetime.timedelta(hours=9)).strftime('%Y-%m-%d') for f in fx})
for d in days:
    c = C['days'].get(d)
    if c and now - c['at'] < 3 * 3600e3: continue
    L = []
    for off in range(0, 600, 100):
        j = get('/matches', {'date': d, 'timezone': 'Asia/Seoul', 'limit': 100, 'offset': off})
        it = items(j)
        for m in it:
            L.append([m.get('id'), iso_ms(m.get('date')), (m.get('homeTeam') or {}).get('name', ''), (m.get('awayTeam') or {}).get('name', '')])
        if len(it) < 100: break
    if L: C['days'][d] = {'at': now, 'L': L}
pool = [x for d in days for x in (C['days'].get(d) or {}).get('L', [])]
n_match = n_pred = n_lu = 0
for f in fx:
    best = None
    for x in pool:
        if x[1] is None or abs(x[1] - f['t']) > 20 * 60000: continue
        s = min(sim(f.get('h'), x[2]), sim(f.get('a'), x[3]))
        if s >= .5 and (not best or s > best[0]): best = (s, x)
    if not best: continue
    n_match += 1
    mid = str(best[1][0]); E = C['m'].setdefault(mid, {})
    if now - E.get('pat', 0) > 6 * 3600e3:
        j = get('/matches/' + mid); it = items(j); d0 = it[0] if it else (j if isinstance(j, dict) else None)
        if isinstance(d0, dict):
            pr = None
            for p in (d0.get('predictions') or {}).get('prematch') or []:
                q = p.get('probabilities') or {}
                h, dr, a = pct(q.get('home')), pct(q.get('draw')), pct(q.get('away'))
                if h is not None and a is not None: pr = [h, dr, a]; break
            E['pr'] = pr
            E['nw'] = [str(n.get('title') or n.get('headline') or '')[:140] for n in (d0.get('news') or [])[:3] if (n.get('title') or n.get('headline'))]
            E['pat'] = now
    if f['t'] - now <= 100 * 60000 and f['t'] - now > -30 * 60000 and not ((E.get('lu') or {}).get('h') and len(E['lu']['h'][1]) >= 11):
        j = get('/lineups/' + mid)
        if isinstance(j, dict):
            lu = {}
            for side, k in (('homeTeam', 'h'), ('awayTeam', 'a')):
                t = j.get(side) or {}
                xi = [p.get('name') for row in (t.get('initialLineup') or []) for p in (row if isinstance(row, list) else [row]) if isinstance(p, dict) and p.get('name')]
                if xi: lu[k] = [t.get('formation') or '', xi[:11]]
            if lu: E['lu'] = lu
    if E.get('pr'): n_pred += 1
    if E.get('lu'): n_lu += 1
    f['hl'] = {'id': mid, 'pr': E.get('pr'), 'nw': E.get('nw') or [], 'lu': E.get('lu')}
# forget matches older than 3 days
C['m'] = {k: v for k, v in C['m'].items() if now - v.get('pat', now) < 3 * 86400e3}
C['days'] = {k: v for k, v in C['days'].items() if k in days or now - v['at'] < 86400e3}
json.dump(C, open(CACHE, 'w'), ensure_ascii=False)
json.dump(D, open(AF, 'w'), ensure_ascii=False)
print('hl_soccer: fx', len(fx), 'matched', n_match, 'pred', n_pred, 'lineups', n_lu, 'calls', calls)
