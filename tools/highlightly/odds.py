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
day = kst.strftime('%Y-%m-%d')
for sp in ('basketball', 'volleyball'):
    st, j = get('/' + sp + '/matches', {'date': day, 'timezone': 'Asia/Seoul', 'limit': 100, 'countryName': 'South Korea'})
    M = (j.get('data') if isinstance(j, dict) else []) or []
    for m in M:
        st2, j2 = get('/' + sp + '/odds', {'matchId': m.get('id')})
        D = (j2.get('data') if isinstance(j2, dict) else []) or []
        print(sp, m.get('id'), (m.get('homeTeam') or {}).get('name'), st2, 'n', len(D), json.dumps(D, ensure_ascii=False)[:600])
    st3, j3 = get('/' + sp + '/odds', {'date': day, 'timezone': 'Asia/Seoul', 'limit': 5})
    D = (j3.get('data') if isinstance(j3, dict) else []) or []
    print(sp, 'odds by date', st3, (j3.get('pagination') if isinstance(j3, dict) else j3), json.dumps(D[:1], ensure_ascii=False)[:2500])
    st4, j4 = get('/' + sp + '/odds', {'date': day, 'timezone': 'Asia/Seoul', 'leagueName': 'KBL' if sp == 'basketball' else 'Volleyball League', 'limit': 5})
    print(sp, 'odds by league', st4, str(j4)[:500])
