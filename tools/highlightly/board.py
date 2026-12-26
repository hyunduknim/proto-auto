# what the live board holds right now (no keys): games, calls spent today, last log lines
import json, urllib.request, time
d = json.loads(urllib.request.urlopen(urllib.request.Request('https://protonumber.mystyle276.workers.dev/api/live', headers={'User-Agent': 'Mozilla/5.0'}), timeout=30).read().decode())
print({k: (v if k != 'games' else len(v)) for k, v in d.items() if k not in ('hlx', 'log', 'sched')}); print('log', d.get('log')); print('sched', json.dumps(d.get('sched'))[:900])
for x in (d.get('hlx') or [])[-12:]: print('hl', time.strftime('%H:%M:%S', time.gmtime(x['at'] + 32400)), x)
for g in d.get('games') or []: print(g.get('id'), g.get('sp'), g.get('lg'), g.get('h'), g.get('a'), 'live' if g.get('live') else 'fin' if g.get('fin') else 'pre', g.get('stx'), g.get('clock'), g.get('hs'), g.get('as'), g.get('per'), 'preAt', g.get('preAt'), 't', g.get('t'), 'up', g.get('up'), 'gf', (g.get('gf') or [])[-3:])
