# Highlightly match look-up for Claude's analysis: predictions, news, lineups and Pinnacle odds for matches whose
# home or away team contains TEAM (comma list). Never prints the key.
import os, json, sys, datetime, urllib.request, urllib.parse, urllib.error
K = os.environ.get('K', '').strip().strip('"\'')
TEAMS = [t.strip().lower() for t in os.environ.get('TEAM', '').split(',') if t.strip()]
S = 'https://sports.highlightly.net/football'
def get(path, params=None):
    url = S + path + ('?' + urllib.parse.urlencode(params) if params else '')
    req = urllib.request.Request(url, headers={'x-rapidapi-key': K, 'Accept': 'application/json', 'User-Agent': 'proto-probe/1'})
    try:
        with urllib.request.urlopen(req, timeout=40) as r: return r.status, json.loads(r.read().decode('utf-8', 'replace'))
    except urllib.error.HTTPError as e: return e.code, str(e.read()[:200])
    except Exception as e: return -1, str(e)[:200]
def items(j):
    if isinstance(j, dict) and isinstance(j.get('data'), list): return j['data']
    return j if isinstance(j, list) else []
kst = datetime.datetime.utcnow() + datetime.timedelta(hours=9)
found = []
for d in sorted({kst.strftime('%Y-%m-%d'), (kst - datetime.timedelta(hours=9)).strftime('%Y-%m-%d')}):
    for off in (0, 100, 200):
        st, j = get('/matches', {'date': d, 'timezone': 'Asia/Seoul', 'limit': 100, 'offset': off})
        it = items(j)
        for m in it:
            nm = ((m.get('homeTeam') or {}).get('name', '') + ' | ' + (m.get('awayTeam') or {}).get('name', '')).lower()
            if any(t in nm for t in TEAMS) and m.get('id') not in [f.get('id') for f in found]: found.append(m)
        if len(it) < 100: break
for m in found:
    mid = m['id']; print('\n==', m.get('date'), (m.get('league') or {}).get('name'), (m.get('homeTeam') or {}).get('name'), 'vs', (m.get('awayTeam') or {}).get('name'), 'id', mid)
    st, j = get('/matches/' + str(mid)); d = items(j)[0] if items(j) else j
    if isinstance(d, dict):
        for p in (d.get('predictions') or {}).get('prematch', [])[:3]: print('  pred', p.get('modelType'), p.get('probabilities'), p.get('description'))
        for n in (d.get('news') or [])[:4]: print('  news', json.dumps(n, ensure_ascii=False)[:260])
    st, j = get('/lineups/' + str(mid))
    if isinstance(j, dict):
        for side in ('homeTeam', 'awayTeam'):
            t = j.get(side) or {}; xi = [p.get('name') for row in (t.get('initialLineup') or []) for p in (row if isinstance(row, list) else [row]) if isinstance(p, dict)]
            print('  XI', side, t.get('formation'), xi[:11])
    st, j = get('/odds', {'matchId': mid})
    for o in items(j):
        for x in o.get('odds', []):
            if 'pinnacle' in str(x.get('bookmakerName', '')).lower() and x.get('market') in ('Full Time Result', 'Over/Under 2.5', 'Over/Under 3.5', 'Asian Handicap -1', 'Both Teams To Score'):
                print('  PIN', x.get('type'), x.get('market'), [(v.get('value'), v.get('odd')) for v in x.get('values', [])])
        bk = sorted({str(x.get('bookmakerName')) for x in o.get('odds', [])}); print('  bookmakers', len(bk), 'pinnacle' if any('pinnacle' in b.lower() for b in bk) else 'NO pinnacle')
if not found: print('no match for', TEAMS)
