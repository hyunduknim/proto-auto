# Highlightly odds probe (owner 12/5 00:31 "진행해보고 전체적으로 검토"): what /odds returns for Korean basketball/volleyball games.
# Never prints the key. About 12 calls.
import os, json, sys, datetime, urllib.request, urllib.parse, urllib.error
K = os.environ.get('K', '').strip()
if not K: print('NO KEY'); sys.exit(1)
def get(path, params):
    url = 'https://sports.highlightly.net' + path + '?' + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={'x-rapidapi-key': K, 'Accept': 'application/json', 'User-Agent': 'proto-auto/1'})
    try:
        with urllib.request.urlopen(req, timeout=40) as r: return r.status, json.loads(r.read().decode('utf-8', 'replace'))
    except urllib.error.HTTPError as e:
        try: b = e.read().decode('utf-8', 'replace')[:400]
        except Exception: b = ''
        return e.code, b
    except Exception as e: return -1, str(e)[:200]
kst = datetime.datetime.utcnow() + datetime.timedelta(hours=9)
for sp in ('basketball', 'volleyball'):
    for dd in (0, 1):
        day = (kst + datetime.timedelta(days=dd)).strftime('%Y-%m-%d')
        st, j = get('/' + sp + '/matches', {'date': day, 'timezone': 'Asia/Seoul', 'limit': 100, 'countryName': 'South Korea'})
        M = (j.get('data') if isinstance(j, dict) else []) or []
        print('\n==', sp, day, st, len(M), [ (m.get('id'), (m.get('league') or {}).get('name'), (m.get('homeTeam') or {}).get('name'), (m.get('awayTeam') or {}).get('name')) for m in M][:8])
        if dd == 0 and M:
            mid = M[0].get('id')
            st2, j2 = get('/' + sp + '/odds', {'matchId': mid})
            print('odds by matchId', st2, json.dumps(j2, ensure_ascii=False)[:3000])
            st3, j3 = get('/' + sp + '/odds', {'date': day, 'timezone': 'Asia/Seoul', 'countryName': 'South Korea', 'limit': 5})
            print('odds by date', st3, json.dumps(j3, ensure_ascii=False)[:1500])
st, j = get('/basketball/bookmakers', {'limit': 100})
print('\nbookmakers', st, json.dumps(j, ensure_ascii=False)[:1200])
