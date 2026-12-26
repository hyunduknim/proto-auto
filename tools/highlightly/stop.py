# R1335: every way ESPN words a stopped hockey game, and how the quick play list writes time-outs
import json, urllib.request, datetime, collections
def pub(u):
    with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=30) as r: return json.loads(r.read().decode('utf-8', 'replace'))
B = 'https://site.api.espn.com/apis/site/v2/sports/'; now = datetime.datetime.utcnow(); C = collections.Counter(); P = collections.Counter(); O = collections.Counter(); n = 0
for d in range(2, 12):
    for e in pub(B + 'hockey/nhl/scoreboard?dates=' + (now - datetime.timedelta(days=d)).strftime('%Y%m%d')).get('events', [])[:5]:
        if e['status']['type']['state'] == 'pre': continue
        n += 1
        for p in pub(B + 'hockey/nhl/summary?event=' + e['id']).get('plays') or []:
            t = p.get('type') or {}
            if t.get('text') == 'Stoppage': C[p.get('text')] += 1
            elif t.get('penaltyMinutes'): P[t['text'] + '|' + str(t['penaltyMinutes'])] += 1
            else: O[t.get('text')] += 1
print(n, 'games'); print('STOP', C.most_common()); print('PEN', P.most_common()); print('OTHER', O.most_common())
for lg, sc in (('basketball/leagues/nba', 'basketball/nba'), ('hockey/leagues/nhl', 'hockey/nhl')):
    ev = [e for k in range(0, 9) for e in pub(B + sc + '/scoreboard?dates=' + (now - datetime.timedelta(days=k)).strftime('%Y%m%d')).get('events', []) if e['status']['type']['state'] != 'pre'] if 'nhl' in lg else pub(B + sc + '/scoreboard').get('events', [])
    ev.sort(key=lambda e: e['status']['type']['state'] != 'in'); i = ev[0]['id']; print(lg, ev[0]['shortName'], json.dumps(ev[0]['status'])[:300], json.dumps(ev[0]['competitions'][0].get('situation'))[:500])
    for p in pub(f'https://sports.core.api.espn.com/v2/sports/{lg}/events/{i}/competitions/{i}/plays?limit=1000').get('items') or []:
        t = p['type']['text']
        if any(w in t.lower() for w in ('time', 'review', 'challenge', 'foul', 'period', 'stoppage', 'substitution', 'tripping', 'hooking')): print(p['id'], json.dumps(p['type'])[:120], p.get('text'), (p.get('team') or {}).get('$ref', '')[-40:], p['clock']['displayValue'], p['period']['number'], p.get('wallclock'))
