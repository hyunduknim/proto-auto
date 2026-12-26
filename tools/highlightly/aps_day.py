# what API-Sports says about today's Korean basketball (2 calls)
import json, os, urllib.request
def get(u):
    r = urllib.request.urlopen(urllib.request.Request(u, headers={'x-apisports-key': os.environ['AF'].strip().strip('"')}), timeout=30)
    return {k: v for k, v in r.headers.items() if 'ratelimit' in k.lower()}, json.loads(r.read().decode())
for u in ('https://v1.basketball.api-sports.io/games?date=2026-12-26&timezone=Asia/Seoul',):
    h, j = get(u); print(h, 'errors', j.get('errors'), 'results', j.get('results'))
    for it in j.get('response', []):
        if 'Korea' in json.dumps(it.get('country') or {}) or 'KBL' in json.dumps(it.get('league') or {}): print(json.dumps(it, ensure_ascii=False)[:900])
