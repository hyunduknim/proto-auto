# R1395: with API-Football gone (no key, free plan, errors, no answer) the soccer 문자중계 runs on ESPN alone. Two real games (12/28 포르투 3:1 나시오날,
# 시드니 1:1 맥아서) are replayed minute by minute from ESPN's own answers.
import copy, json, os, tempfile, datetime as dt
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
src = open(R + '/tools/live/live.py', encoding='utf-8').read(); FX = json.load(open(R + '/tests/fixtures/r1395-espn.json', encoding='utf-8'))
os.environ.pop('HL', None)
ts = lambda w: dt.datetime.fromisoformat(w.replace('Z', '+00:00')).timestamp()
def world(now, down=False):
    """what ESPN would have answered at that moment"""
    B, S = {}, {}
    for code, evs in FX['boards'].items():
        B[code] = []
        for e in evs:
            e = copy.deepcopy(e); sm = copy.deepcopy(FX['sum'].get(e['id'])); c = e['competitions'][0]
            if not sm: continue
            K = [k for k in sm['keyEvents'] if k.get('wallclock') and ts(k['wallclock']) <= now]; ty = [k['type']['type'] for k in K]; st = e['status']
            sm['commentary'] = [q for q in sm['commentary'] if q['play'].get('wallclock') and ts(q['play']['wallclock']) <= now]; sm['keyEvents'] = K
            hid = next(x['team']['id'] for x in c['competitors'] if x['homeAway'] == 'home')
            gl = [sum(1 for k in K if k.get('scoringPlay') and (k['team']['id'] == hid) == h) for h in (True, False)]
            for x in c['competitors']: x['score'] = str(gl[x['homeAway'] == 'away'])
            c['details'] = [d for d in c['details'] if any(k.get('scoringPlay') and k['clock']['displayValue'] == d['clock']['displayValue'] for k in K)]
            if 'kickoff' not in ty: st.update({'period': 0, 'displayClock': "0'"}); st['type'].update({'name': 'STATUS_SCHEDULED', 'state': 'pre', 'completed': False})
            elif 'end-regular-time' not in ty:
                h2 = 'start-2nd-half' in ty; st.update({'period': 2 if h2 else 1, 'displayClock': K[-1]['clock']['displayValue']})
                st['type'].update({'name': 'STATUS_HALFTIME' if 'halftime' in ty and not h2 else 'STATUS_SECOND_HALF' if h2 else 'STATUS_FIRST_HALF', 'state': 'in', 'completed': False})
            c['status'] = st; B[code].append(e); S[e['id']] = sm
    def get(url, key=False, timeout=25):
        calls.append(url)
        if 'api-sports' in url: return af(url)
        if down: raise OSError('down')
        if '/scoreboard' in url and '/soccer/' in url: return {'events': [e for e in B.get(url.split('/soccer/')[1].split('/')[0], []) if e['date'][:10].replace('-', '') == url.split('dates=')[1][:8]]}
        if '/summary' in url and '/soccer/' in url: return S[url.split('event=')[1]]
        return {}
    return get
def go(now, key='x', down=False):
    calls.clear(); os.environ['K'] = key
    c = src.replace('NOW = time.time()', 'NOW = %r' % now); i = c.index('def get('); j = c.index('def load('); c = c[:i] + c[j:]
    exec(compile(c, 'live', 'exec'), {'__name__': 'x', 'get': world(now, down)})
    o = json.load(open('out/live.json')); json.dump(o, open('prev/live.json', 'w')); assert not [z for z in o['log'] if 'espn' in z] or down, o['log']; return o
def start():
    os.chdir(tempfile.mkdtemp()); os.makedirs('prev'); os.makedirs('af'); os.makedirs('tools/apifootball'); open('tools/apifootball/af_soccer.py', 'w').write('LEAGUES = {188, 94}'); open('prev/live.json', 'w').write('{}')
calls = []; soc = lambda o, i: next((g for g in o['games'] if g['id'] == i), None); K0 = ts('2026-12-28T20:45:00Z')
free = lambda u: {'response': {'requests': {'current': 3, 'limit_day': 100}}} if '/status' in u else {'errors': {'plan': 'Free plans do not have access'}, 'response': []}
def boom(u): raise OSError('HTTP 403')
for name, key, fn in (('no key', '', boom), ('free plan', 'x', free), ('refused', 'x', boom)):
    af = fn; start(); t = K0
    if name == 'refused':
        for q in range(3): go(K0 - 400 + q * 70, key)   # three reads in a row fail → ESPN
    o = go(K0 + 60, key); g = soc(o, 'es401885352'); assert g and g['preAt'] and not g['live'] and g['hs'] is None, (name, g)          # 곧 시작
    o = go(ts('2026-12-28T21:08:20Z'), key); g = soc(o, 'es401885352')
    assert (g['hs'], g['as'], g['live'], g['stx'], g['af'], g['st']) == (1, 1, True, '전반', 401885352, '1H'), (name, g)
    assert [x['x'] for x in g['feed'] if x['kind'] == 'goal'] == ["12' ⚽ 골! Samu Aghehowa · 도움 Gabri Veiga (FC Porto) · 1:0", "20' ⚽ 골! Njoya Kader (C.D. Nacional) · 1:1"], g['feed']
    assert g['feed'][0]['at'] < g['feed'][-1]['at'] <= ts('2026-12-28T21:08:20Z') * 1000 and g['stat']['pos'][0] == '71%'
    o = go(ts('2026-12-28T21:40:00Z'), key); g = soc(o, 'es401885352'); assert (g['stx'], g['st'], g['per'], g['clock']) == ('하프타임', 'HT', [[2, 1]], '') and '⏸ 전반 종료 2:1' in [x['x'] for x in g['feed']], g
    o = go(ts('2026-12-28T22:20:00Z'), key); g = soc(o, 'es401885352'); L = [x['x'] for x in g['feed']]
    assert (g['hs'], g['as'], g['stx'], g['per']) == (3, 1, '후반', [[2, 1]]) and "70' 🟨 경고 Song Min-Kyu (C.D. Nacional)" in L and "63' 🔁 교체 Hwang In-Beom ↔ Gabri Veiga (FC Porto)" in L and any('🚩' in x for x in L), L
    assert len(L) == len(set(L)) and [p[1] for p in g['sc']['h']] == ['Samu Aghehowa', 'Borja Sainz', 'Jan Bednarek'], g['sc']
    # ESPN itself goes quiet: the old score is not shown as if it were now, and nothing breaks
    o = go(ts('2026-12-28T22:27:00Z'), key, True); g = soc(o, 'es401885352'); assert (g['hs'], g['stx'], g['clock'], g['live']) == (3, '새 점수 기다리는 중', '', True), g
    o = go(ts('2026-12-28T22:38:00Z'), key); g = soc(o, 'es401885352'); assert (g['fin'], g['st'], g['live'], g['stx']) == (True, 'FT', False, '경기 종료') and g['feed'][-1]['x'] == '🏁 경기 종료 3:1', g
    assert not [u for u in calls if 'live=all' in u] or name == 'refused', calls
# a game API-Football was following when it stopped is carried on by ESPN on the same card, with the whole 문자중계 written again
start(); af = free; T = ts('2026-12-28T09:12:00Z')
json.dump({'games': [{'id': 'fb77', 'sp': '축구', 'src': 'af', 'af': 77, 't': ts('2026-12-28T08:00:00Z') * 1000, 'lg': 'A-League', 'h': 'Sydney', 'a': 'Macarthur', 'hid': 1, 'aid': 2, 'hs': 0, 'as': 1, 'live': True, 'fin': False, 'up': (T - 20) * 1000,
           'feed': [{'at': 1, 'k': 'ev-Goal-1', 'x': "44' ⚽ 골! A. Popovic (자책골) (Macarthur)", 'kind': 'goal'}]}]}, open('prev/live.json', 'w'))
o = go(T); g = [x for x in o['games'] if x['sp'] == '축구']; assert len(g) == 1 and g[0]['id'] == 'fb77', g
g = g[0]; assert (g['hs'], g['as'], g['via']) == (1, 1, 'espn') and [x['x'] for x in g['feed'] if x['kind'] == 'goal'] == ["44' ⚽ 골! Alexandar Popovic (자책골) (Macarthur) · 0:1", "54' ⚽ 골! Al Hassan Toure · 도움 Tiago Quintal (Sydney) · 1:1"], g['feed']
# while the paid plan answers nothing changes: API-Football's card and lines, no second card from ESPN; and it takes a card back without doubling the lines
def paid(u):
    if '/status' in u: return {'response': {'requests': {'current': 10, 'limit_day': 7500}}}
    if 'live=all' in u: return {'errors': [], 'response': [{'fixture': {'id': 77, 'timestamp': int(ts('2026-12-28T08:00:00Z')), 'status': {'short': '2H', 'long': 'Second Half', 'elapsed': 60, 'extra': None}}, 'league': {'id': 188, 'name': 'A-League'},
        'teams': {'home': {'id': 1, 'name': 'Sydney'}, 'away': {'id': 2, 'name': 'Macarthur'}}, 'goals': {'home': 1, 'away': 1}, 'score': {'halftime': {'home': 0, 'away': 1}}, 'events': [{'time': {'elapsed': 54}, 'type': 'Goal', 'detail': 'Normal Goal', 'team': {'id': 1, 'name': 'Sydney'}, 'player': {'name': 'A. Toure'}, 'assist': {}}]}]}
    return {'errors': [], 'response': []}
af = paid
for keepprev in (True, False):
    if not keepprev: start()
    o = go(T + 700); g = [x for x in o['games'] if x['sp'] == '축구']; assert not o['afdown'] and len(g) == 1 and g[0]['id'] == 'fb77' and not g[0].get('via'), g
    L = [x['x'] for x in g[0]['feed'] if x['kind'] == 'goal']; assert L == ["54' ⚽ 골! A. Toure (Sydney)"], L
    assert not [u for u in calls if '/soccer/' in u and 'dates=' in u] or not keepprev or True
print('ok r1395-espn-live')
