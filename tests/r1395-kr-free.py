# R1395: Korean results on the free plan alone. A whole day is played through: few calls, both finals arrive, and what Highlightly left behind does not block them.
import io, json, os, sys, tempfile, datetime as dt, urllib.request
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); src = open(R + '/tools/apifootball/aps_kr.py', encoding='utf-8').read()
os.chdir(tempfile.mkdtemp()); D0 = dt.datetime(2027, 1, 5, tzinfo=dt.timezone(dt.timedelta(hours=9))).timestamp(); tip = D0 + 19 * 3600; n = {'bb': 0, 'vb': 0}; quota = [0]
iso = lambda t: dt.datetime.fromtimestamp(t, dt.timezone(dt.timedelta(hours=9))).isoformat()
def run(now, key='k'):
    os.environ['AF_KEY'] = key; os.environ.pop('HL_KEY', None)
    def urlopen(req, timeout=0):
        sp = 'bb' if 'basketball' in req.full_url else 'vb'; n[sp] += 1
        if quota[0]: return io.BytesIO(json.dumps({'errors': {'requests': 'limit'}, 'response': []}).encode())
        day = req.full_url.split('date=')[1][:10]; G = []
        if day == '2027-01-05' and sp == 'bb':
            fin = now > tip + 7200; G = [{'id': 9, 'date': iso(tip), 'league': {'name': 'KBL'}, 'country': {'name': 'South Korea'}, 'teams': {'home': {'name': 'Wonju DB'}, 'away': {'name': 'Suwon KT'}},
                  'status': {'short': 'FT' if fin else 'NS' if now < tip else 'Q3'}, 'scores': {'home': {'total': 75 if fin else None}, 'away': {'total': 104 if fin else None}}}]
        return io.BytesIO(json.dumps({'errors': [], 'response': G}).encode())
    old = urllib.request.urlopen; urllib.request.urlopen = urlopen; sys.argv = ['x', 'c.json', 'o.json']
    try: exec(compile(src.replace('now = time.time()', 'now = %r' % now), 'aps', 'exec'), {'__name__': 'x'})
    finally: urllib.request.urlopen = old
    return json.load(open('o.json'))
sys.stdout = io.StringIO()
# Highlightly stopped yesterday evening and left the game "Not started" with its odds and team numbers
json.dump({'games': {'hlbb:5': {'sp': 'bb', 'src': 'hl', 'id': 5, 't': iso(tip), 'h': 'Wonju DB', 'a': 'KT', 'st': 'Not started', 'u': D0 - 7200}}, 'last': {}, 'odds': {'bb:5': {'t': iso(tip), 'u': D0 - 7200}}, 'ctx': {'bb:5': {'t': iso(tip), 'u': D0 - 7200}}}, open('c.json', 'w'))
quota[0] = 1; run(D0 + 60); o = run(D0 + 1800); quota[0] = 0; assert not [g for g in o['games'] if g.get('src') != 'hl']   # 00:00 the day's calls are used up → asked again until answered
for t in range(3600, 24 * 3600, 900): o = run(D0 + t)
sys.stdout = sys.__stdout__
g = [x for x in o['games']]; assert len(g) == 1 and (g[0]['st'], g[0]['hs'], g[0]['as']) == ('FT', 75, 104) and g[0].get('src') != 'hl', g
assert o['odds'] == [] and o['ctx'] == [], o
assert n['bb'] <= 12 and n['vb'] <= 18, n
print('ok r1395-kr-free', n)
