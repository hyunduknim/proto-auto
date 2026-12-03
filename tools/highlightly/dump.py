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
