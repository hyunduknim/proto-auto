# prints the raw shape of one finished Korean basketball and volleyball match from Highlightly (no key printed)
import os, json, datetime, urllib.request, urllib.parse
K = os.environ.get('K', '').strip().strip('"\'')
def get(path, params):
    req = urllib.request.Request('https://sports.highlightly.net' + path + '?' + urllib.parse.urlencode(params), headers={'x-rapidapi-key': K, 'Accept': 'application/json', 'User-Agent': 'proto/1'})
    with urllib.request.urlopen(req, timeout=40) as r: return json.loads(r.read().decode('utf-8', 'replace'))
kst = datetime.datetime.utcnow() + datetime.timedelta(hours=9)
for sp in ('basketball', 'volleyball'):
    for d in ((kst - datetime.timedelta(days=1)).strftime('%Y-%m-%d'), kst.strftime('%Y-%m-%d')):
        j = get('/' + sp + '/matches', {'date': d, 'timezone': 'Asia/Seoul', 'limit': 100, 'countryName': 'South Korea'})
        it = j.get('data') if isinstance(j, dict) else j
        print('==', sp, d, 'n', len(it or []), 'pagination', json.dumps({k: v for k, v in j.items() if k != 'data'})[:200] if isinstance(j, dict) else '')
        for m in (it or [])[:40]:
            print('  ', (m.get('league') or {}).get('name'), '|', (m.get('homeTeam') or {}).get('name'), 'vs', (m.get('awayTeam') or {}).get('name'), '|', m.get('date'), '|', json.dumps(m.get('state'), ensure_ascii=False)[:300])
        if it:
            print('  KEYS', sorted(it[0].keys()))
            print('  FULL', json.dumps(it[-1], ensure_ascii=False)[:1500])
# R1335: what each source says about a stopped game (time-outs, breaks, reviews, substitutions, cards)
import re, collections
def pub(u):
    with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=30) as r: return json.loads(r.read().decode('utf-8', 'replace'))
for sp in ('volleyball', 'basketball'):
    try:
        j = get('/' + sp + '/matches', {'date': kst.strftime('%Y-%m-%d'), 'timezone': 'Asia/Seoul', 'limit': 100, 'countryName': 'South Korea'})
        it = [m for m in j.get('data') or []]
        it.sort(key=lambda m: 'not started' in str((m.get('state') or {}).get('description')).lower() or 'finish' in str((m.get('state') or {}).get('description')).lower())
        if it: print('== DETAIL', sp, json.dumps(get('/%s/matches/%s' % (sp, it[0]['id']), {}), ensure_ascii=False)[:3500])
    except Exception as e: print('detail', sp, str(e)[:200])
B = 'https://site.api.espn.com/apis/site/v2/sports/'; day = lambda n: (kst - datetime.timedelta(days=n)).strftime('%Y%m%d')
for lg in ('basketball/nba', 'hockey/nhl', 'soccer/eng.2', 'soccer/eng.1'):
    try:
        evs = []
        for n in range(0, 9):
            evs = [e for e in pub(B + lg + '/scoreboard?dates=' + day(n)).get('events', []) if e['status']['type']['state'] != 'pre']
            if evs: break
        for e in evs[:2]:
            st = e['status']; print('== ESPN', lg, e['shortName'], json.dumps(st)[:300], 'situation', json.dumps(e['competitions'][0].get('situation'))[:500])
            s = pub(B + lg + '/summary?event=' + e['id']); print('  summary keys', list(s.keys()))
            L = s.get('plays') or [dict((c.get('play') or {}), text=(c.get('play') or {}).get('text') or c.get('text')) for c in s.get('commentary') or []]
            T = collections.OrderedDict()
            for p in L:
                k = json.dumps(p.get('type')); T.setdefault(k, [0, []]); T[k][0] += 1
                if len(T[k][1]) < 2: T[k][1].append([str(p.get('text'))[:150], (p.get('team') or {}).get('id') or (p.get('team') or {}).get('displayName'), (p.get('clock') or {}).get('displayValue'), (p.get('period') or {}).get('number'), p.get('wallclock')])
            for k, v in T.items():
                if not re.search(r'[Jj]ump ?[Ss]hot|[Ll]ayup|[Dd]unk|[Ff]ree ?[Tt]hrow', k): print('  ', v[0], k[:110], json.dumps(v[1], ensure_ascii=False)[:420])
    except Exception as e: print('espn', lg, str(e)[:200])
