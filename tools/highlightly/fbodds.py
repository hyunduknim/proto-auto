# R1092 probe: Highlightly football odds market names (Emperor's Cup). Never prints the key.
import os, json, sys, datetime, urllib.request, urllib.parse, collections
K = os.environ.get('K', '').strip()
def get(path, params):
    req = urllib.request.Request('https://sports.highlightly.net' + path + '?' + urllib.parse.urlencode(params), headers={'x-rapidapi-key': K, 'Accept': 'application/json', 'User-Agent': 'proto-auto/1'})
    try:
        with urllib.request.urlopen(req, timeout=40) as r: return json.loads(r.read().decode())
    except Exception as e: return {'err': str(e)[:200]}
kst = datetime.datetime.utcnow() + datetime.timedelta(hours=9)
j=get('/football/odds',{'matchId':1401093992});D=j.get('data') or []
mk=collections.Counter();ex={}
for row in D:
    print('row keys',[x for x in row if x!='odds'],row.get('leagueName'))
    for o in row.get('odds') or []:
        k=(o.get('type'),o.get('market'));mk[k]+=1;ex.setdefault(k,[(v.get('value'),v.get('odd')) for v in o.get('values') or []])
for k,n in mk.most_common(40): print(n,k,ex[k][:6])
m=get('/football/matches/1401093992',{});m=(m[0] if isinstance(m,list) and m else m);print('league',json.dumps((m.get('league') if isinstance(m,dict) else None),ensure_ascii=False))
for day in (kst.strftime('%Y-%m-%d'),):
    for lg in ('Emperor’s Cup', "Emperor's Cup"):
        j = get('/football/odds', {'date': day, 'timezone': 'Asia/Seoul', 'leagueName': lg, 'limit': 5})
        D = j.get('data') if isinstance(j, dict) else None
        print(lg, 'n', len(D or []), str(j)[:200] if not D else '')
        mk = collections.Counter(); ex = {}
        for row in D or []:
            for o in row.get('odds') or []:
                k = (o.get('type'), o.get('market')); mk[k] += 1
                ex.setdefault(k, [v.get('value') for v in o.get('values') or []])
        for k, n in mk.most_common(40): print(n, k, ex[k])
        if D: print(json.dumps({x: D[0].get(x) for x in D[0] if x != 'odds'}, ensure_ascii=False)[:400]); break
