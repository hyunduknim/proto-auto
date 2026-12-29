# R1395: af_soccer.py writes the same file from free sources when the paid plan is over, and Highlightly's old answers are left out
import json, os, sys, tempfile, time, copy
R = os.path.realpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); sys.dont_write_bytecode = True; sys.path.insert(0, R + '/tools/apifootball')
import espn_soccer as E
F = json.load(open(R + '/tests/fixtures/r1395-espn.json', encoding='utf-8')); ev = F['boards']['por.1']; NOW = 1798490700 - 3000  # 50 minutes before 포르투-나시오날
fpl = {'teams': [{'id': 1, 'name': 'Spurs'}, {'id': 2, 'name': 'Leeds'}], 'elements': [
  {'id': 1, 'team': 1, 'web_name': 'A', 'status': 'i', 'news': 'Knee injury', 'starts': 10, 'chance_of_playing_next_round': 0}, {'id': 2, 'team': 1, 'web_name': 'B', 'status': 's', 'news': 'Suspended', 'starts': 1, 'chance_of_playing_next_round': 0},
  {'id': 3, 'team': 1, 'web_name': 'C', 'status': 'u', 'news': 'Joined X on loan', 'starts': 9, 'chance_of_playing_next_round': 0}, {'id': 4, 'team': 2, 'web_name': 'D', 'status': 'd', 'news': 'Knock - 75% chance', 'starts': 12, 'chance_of_playing_next_round': 75}, {'id': 5, 'team': 1, 'web_name': 'E', 'status': 'a', 'news': '', 'starts': 12}]}
epl = [{'id': '9', 'date': '2026-12-28T20:30Z', 'status': {'type': {'name': 'STATUS_SCHEDULED'}}, 'competitions': [{'competitors': [{'homeAway': 'home', 'team': {'id': '367', 'displayName': 'Tottenham Hotspur'}}, {'homeAway': 'away', 'team': {'id': '357', 'displayName': 'Leeds United'}}]}]}]
ros = lambda: {'athletes': [{'id': p['athlete']['id'], 'displayName': p['athlete']['displayName'], 'statistics': {'splits': {'categories': [{'stats': [{'name': 'appearances', 'value': 15}, {'name': 'subIns', 'value': 1}]}]}}} for p in F['sum']['401885352']['rosters'][0]['roster'][:10]] + [{'id': '1', 'displayName': 'Missing Man', 'statistics': {'splits': {'categories': [{'stats': [{'name': 'appearances', 'value': 14}, {'name': 'subIns', 'value': 0}]}]}}}]}
sch = {'events': [{'date': '2026-08-%02dT19:00Z' % (9 + i), 'competitions': [{'status': {'type': {'name': 'STATUS_FULL_TIME'}}, 'competitors': [{'homeAway': 'home' if i % 2 else 'away', 'team': {'id': '437'}, 'score': {'value': 2.0}}, {'homeAway': 'away' if i % 2 else 'home', 'team': {'id': '8'}, 'score': {'value': float(i)}}]}]} for i in range(4)]}
seen, dead = [], []
def fetch(u):
    seen.append(u)
    if dead: return None
    if u == E.FPL: return None if 'fpl' in dead else fpl
    if '/scoreboard' in u: return {'events': ev if '/por.1/' in u and u.endswith('20261228') else epl if '/eng.1/' in u and u.endswith('20261228') else []}
    if '/roster' in u: return ros()
    if '/schedule' in u: return sch
    if '/summary' in u: return F['sum'].get(u.split('event=')[1])
E.fetch = fetch; C = {}; o = E.build(C, NOW); g = next(x for x in o['fx'] if x['id'] == 401885352); e = next(x for x in o['fx'] if x['id'] == 9)
assert o['ok'] and g['lg'] == 'Primeira Liga' and g['injNA'] and g['lu']['h']['f'] == '4-3-3' and len(g['lu']['h']['xi']) == 11 and g['lu']['h']['miss'] == ['Missing Man'], g
assert g['ts']['h'] == {'form': 'WWDL', 'gf': [2.0, 2.0], 'ga': [2.0, 1.0], 'pl': [2, 2]}, g['ts']
assert not e['injNA'] and [r[0] for r in e['inj']['h']] == ['A', 'B'] and e['inj']['h'][1][2] == 'Suspended' and e['inj']['a'][0][1] == 'Questionable' and e['inj']['h'][0][4]['key'] == 1, e['inj']
# R1395c: ESPN's season numbers already hold the game being played: 'Missing Man' 14 starts of 23 before it is a regular (60.9%), of 24 not
r0 = ros; ros = lambda: (lambda j: ([p['statistics']['splits']['categories'][0]['stats'][0].update(value=25) for p in j['athletes'][:-1]], j)[1])(r0())
o2 = E.build({}, NOW + 3600); z = next(x for x in o2['fx'] if x['id'] == 401885352); assert z['key']['h']['n'] == 23 and z['lu']['h']['miss'] == ['Missing Man'], (z['key'], z['lu']['h']['miss']); ros = r0
C4 = json.loads(json.dumps(C)); C4['espn']['ros']['por.1:437']['at'] = NOW - 21 * 3600; k = len(seen); E.build(C4, NOW + 3600); assert not any('/437/roster' in u for u in seen[k:])  # numbers from before kick-off are kept while it is played
k = len(seen); E.build(C, NOW + 60); assert len(seen) - k <= 3 and all("summary" in u for u in seen[k:]), seen[k:]  # within the minute only the line-ups still awaited are asked again
dead.append(1); assert E.build(C, NOW + 13 * 3600)['ok'] is False                    # everything unreachable for half a day → the file is not replaced
o = E.build(json.loads(json.dumps(C)), NOW + 3600); assert all(x['id'] != 9 or not x['injNA'] for x in o['fx'])
# R1395b: the free plan's own 결장 list fills leagues that have no other; refused → 정보 없음 stays, asked again 2 hours later
sys.argv = ['x', 'c', 'o']; os.environ['AF_KEY'] = 'k'; import af_soccer as A
def ans(path, **q): hits.append(q); A.calls += 1; return {'paging': {'total': 1}, 'response': [{'fixture': {'timestamp': 1798490700}, 'league': {'id': 94}, 'team': {'name': 'Nacional'}, 'player': {'id': 7, 'name': 'M. Man', 'type': 'Missing Fixture', 'reason': 'Knee Injury'}}] if q['date'] == '2026-12-29' else []}
def no(path, **q): hits.append(q); A.bad.add(path); return {'response': []}
hits = []; C2 = json.loads(json.dumps(C)); C2['espn']['ros']['por.1:3472']['key']['1'] = ['Missing Man', 14]; o = {'fx': [copy.deepcopy(g)]}; o['fx'][0].update({'injNA': True, 'inj': {'h': [], 'a': []}})
C3 = json.loads(json.dumps(C2)); A.get = no; A.free_inj(C3, o, NOW); assert o['fx'][0]['injNA'] and len(hits) == 2; A.free_inj(C3, o, NOW + 3600); assert len(hits) == 2; A.free_inj(C3, o, NOW + 7300); assert len(hits) == 4; hits.clear()
A.get = ans; A.free_inj(C2, o, NOW); z = o['fx'][0]; assert not z['injNA'] and z['inj']['a'] == [['M. Man', 'Missing Fixture', 'Knee Injury', 7, {'key': 1, 'st': 14}]] and z['injSrc'] == 'API-Football 무료' and C2['finj']['n'] == 2, z
assert A.same_team('Sheffield Utd', 'Sheffield United') and A.same_team('West Brom', 'West Bromwich Albion') and not A.same_team('Sheffield Utd', 'Sheffield Wednesday') and not A.same_team('Manchester City', 'Manchester United')
# Highlightly silent for 6 hours → its old answers are taken out
os.chdir(tempfile.mkdtemp()); json.dump({'fx': [{'id': 1, 't': int(time.time() * 1000) + 3600000, 'h': 'A', 'a': 'B', 'hl': {'pr': [.5, .2, .3]}}], 'hlx': [1]}, open('a.json', 'w')); json.dump({'days': {}, 'm': {}, 'ok': int(time.time() * 1000) - 7 * 3600000}, open('h.json', 'w'))
src = open(R + '/tools/apifootball/hl_soccer.py', encoding='utf-8').read(); os.environ['HL_KEY'] = 'k'; sys.argv = ['x', 'h.json', 'a.json']
import urllib.request, urllib.error
def refuse(*a, **k): raise urllib.error.HTTPError('u', 403, 'no', {}, None)
urllib.request.urlopen = refuse
try: exec(compile(src, 'hl', 'exec'), {'__name__': 'x'})
except SystemExit: pass
d = json.load(open('a.json')); assert 'hl' not in d['fx'][0] and d['hlx'] == [], d
print('ok r1395-free-soccer')
