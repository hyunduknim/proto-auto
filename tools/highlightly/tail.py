# the last plays of the NBA game on now, as the phone reads them
import json, urllib.request
def pub(u): return json.loads(urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=30).read().decode())
for e in pub('https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard').get('events', []):
    if e['status']['type']['state'] == 'in':
        i = e['id']; print(e['shortName'], json.dumps(e['status'])[:200])
        for p in (pub(f'https://sports.core.api.espn.com/v2/sports/basketball/leagues/nba/events/{i}/competitions/{i}/plays?limit=1000').get('items') or [])[-22:]: print(p['id'], p['type']['text'], '|', p.get('text'), (p.get('team') or {}).get('$ref', '')[-22:-15], p['clock']['displayValue'], p['period']['number'], p.get('wallclock'))
