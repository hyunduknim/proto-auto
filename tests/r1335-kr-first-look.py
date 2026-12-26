# R1335: the first look of the day at 00:00 got "request limit" and 국내농구 stayed away all day (12/26)
import json, os, tempfile, time, datetime as dt
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'tools/live/live.py'), encoding='utf-8').read()
os.environ['K'] = 'x'; os.environ.pop('HL', None); os.chdir(tempfile.mkdtemp()); os.makedirs('prev'); os.makedirs('af'); open('prev/live.json', 'w').write('{}')
B = 1798210802
def go(at, ans):
    n = []
    def get(url, key=False, timeout=25):
        if 'v1.basketball' in url and '/games?date' in url: n.append(1); return ans
        return {}
    c = src.replace('NOW = time.time()', 'NOW = %d' % at); i = c.index('def get('); j = c.index('def load('); c = c[:i] + c[j:]
    exec(compile(c, 'live', 'exec'), {'__name__': 'x', 'get': get})
    o = json.load(open('out/live.json')); json.dump(o, open('prev/live.json', 'w')); return len(n), [g['id'] for g in o['games']]
G = {'id': 5, 'timestamp': B + 14 * 3600, 'country': {'name': 'South Korea'}, 'league': {'name': 'KBL'}, 'status': {'short': 'NS', 'long': 'Not Started'},
     'teams': {'home': {'name': 'Wonju DB', 'id': 1}, 'away': {'name': 'Anyang JungKwanJang', 'id': 2}}, 'scores': {'home': {'total': None}, 'away': {'total': None}}}
E = {'errors': {'requests': 'You have reached the request limit for the day'}, 'response': []}
r = [go(B, E), go(B + 8, E), go(B + 620, E), go(B + 700, E), go(B + 1300, {'errors': [], 'response': [G]}), go(B + 1400, {'errors': [], 'response': [G]})]
assert [x[0] for x in r] == [1, 0, 1, 0, 1, 0], r
assert r[-1][1] == ['ba5'], r
r = [go(B + 86400, {'errors': [], 'response': []}), go(B + 86400 + 3600, {'errors': [], 'response': [G]}), go(B + 86400 + 10900, {'errors': [], 'response': [G]})]
assert [x[0] for x in r] == [1, 0, 1], r
print('ok r1335-kr-first-look')
