#!/usr/bin/env python3
"""Fetch the newest NBA official injury report PDF and turn it into JSON.

Display only: the site shows this list beside the ESPN one. It does not change marking.
Usage: python3 nba_injury.py OUT.json [--dump RAW.txt]
Source: https://ak-static.cms.nba.com/referee/injury/Injury-Report_YYYY-MM-DD_HH_MMPM.pdf
(published every 15 minutes, US Eastern time).
"""
import datetime as dt, json, re, subprocess, sys, tempfile, urllib.request, os
from zoneinfo import ZoneInfo

BASE = 'https://ak-static.cms.nba.com/referee/injury/Injury-Report_'
TEAMS = ['Atlanta Hawks','Boston Celtics','Brooklyn Nets','Charlotte Hornets','Chicago Bulls','Cleveland Cavaliers',
 'Dallas Mavericks','Denver Nuggets','Detroit Pistons','Golden State Warriors','Houston Rockets','Indiana Pacers',
 'LA Clippers','Los Angeles Clippers','Los Angeles Lakers','Memphis Grizzlies','Miami Heat','Milwaukee Bucks',
 'Minnesota Timberwolves','New Orleans Pelicans','New York Knicks','Oklahoma City Thunder','Orlando Magic',
 'Philadelphia 76ers','Phoenix Suns','Portland Trail Blazers','Sacramento Kings','San Antonio Spurs','Toronto Raptors',
 'Utah Jazz','Washington Wizards']
ABBR = {'ATL':'Atlanta Hawks','BOS':'Boston Celtics','BKN':'Brooklyn Nets','CHA':'Charlotte Hornets','CHI':'Chicago Bulls',
 'CLE':'Cleveland Cavaliers','DAL':'Dallas Mavericks','DEN':'Denver Nuggets','DET':'Detroit Pistons','GSW':'Golden State Warriors',
 'HOU':'Houston Rockets','IND':'Indiana Pacers','LAC':'LA Clippers','LAL':'Los Angeles Lakers','MEM':'Memphis Grizzlies','MIA':'Miami Heat',
 'MIL':'Milwaukee Bucks','MIN':'Minnesota Timberwolves','NOP':'New Orleans Pelicans','NYK':'New York Knicks','OKC':'Oklahoma City Thunder',
 'ORL':'Orlando Magic','PHI':'Philadelphia 76ers','PHX':'Phoenix Suns','POR':'Portland Trail Blazers','SAC':'Sacramento Kings',
 'SAS':'San Antonio Spurs','TOR':'Toronto Raptors','UTA':'Utah Jazz','WAS':'Washington Wizards'}
STATUS = ('Out','Doubtful','Questionable','Probable','Available')
RE_DATE = re.compile(r'\b(\d{2})/(\d{2})/(\d{4})\b')
RE_TIME = re.compile(r'\b(\d{1,2}:\d{2})\s*\(ET\)')
RE_MATCH = re.compile(r'\b([A-Z]{2,3})@([A-Z]{2,3})\b')
RE_PLAYER = re.compile(r"^([A-Z][A-Za-z'.\- ]*?),\s*([A-Z][A-Za-z'.\- ]*)$")


def fetch(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (proto-auto injury reader)'})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def newest():
    now = dt.datetime.now(ZoneInfo('America/New_York'))
    t = now.replace(second=0, microsecond=0, minute=now.minute - now.minute % 15)
    for _ in range(24):
        url = BASE + t.strftime('%Y-%m-%d') + '_' + t.strftime('%I_%M%p') + '.pdf'
        try:
            data = fetch(url)
            if data[:4] == b'%PDF':
                return url, t, data
        except Exception:
            pass
        t -= dt.timedelta(minutes=15)
    return None, None, None


def team_in(cell):
    for name in TEAMS:
        if cell.startswith(name):
            return 'LA Clippers' if name == 'Los Angeles Clippers' else name
    return None


def parse(text):
    games, cur_date, cur_time, cur_game, cur_team, last = {}, None, None, None, None, None
    loose, open_row = [], False
    for raw in text.splitlines():
        line = raw.strip()
        if not line or line.startswith('Injury Report:') or re.match(r'^Page \d+ of \d+', line):
            continue
        if line.startswith('Game Date') or line.startswith('Matchup'):
            continue
        cells = [c.strip() for c in re.split(r'\s{2,}', line) if c.strip()]
        used = set()
        for i, c in enumerate(cells):
            m = RE_DATE.fullmatch(c)
            if m:
                cur_date = f'{m.group(3)}-{m.group(1)}-{m.group(2)}'; used.add(i); continue
            m = RE_TIME.fullmatch(c) or RE_TIME.match(c)
            if m and i not in used:
                cur_time = m.group(1); used.add(i); continue
            m = RE_MATCH.fullmatch(c)
            if m:
                key = f'{cur_date}|{m.group(0)}'
                cur_game = games.setdefault(key, {'date': cur_date, 'time': cur_time, 'matchup': m.group(0),
                                                  'away': m.group(1), 'home': m.group(2),
                                                  'awayName': ABBR.get(m.group(1)), 'homeName': ABBR.get(m.group(2)), 'teams': {}})
                cur_team = None; used.add(i); continue
        rest = [c for i, c in enumerate(cells) if i not in used]
        if rest:
            t = team_in(rest[0])
            if t and cur_game is not None:
                cur_team = cur_game['teams'].setdefault(t, {'players': [], 'notSubmitted': False})
                left = rest[0][len(t):].strip()
                rest = ([left] if left else []) + rest[1:]
        if not rest or cur_team is None:
            continue
        joined = ' '.join(rest)
        if 'NOT YET SUBMITTED' in joined:
            cur_team['notSubmitted'] = True; last = None; loose = []; continue
        si = next((i for i, c in enumerate(rest) if c in STATUS), None)
        if si is not None and si >= 1:
            pm = RE_PLAYER.match(rest[si - 1])
            if pm:
                name = (pm.group(2).strip() + ' ' + pm.group(1).strip()).strip()
                inline = ' '.join(rest[si + 1:])
                if inline and loose and last is not None:
                    last['reason'] = (last['reason'] + ' ' + ' '.join(loose)).strip()[:120]
                    loose = []
                # A reason that wraps is printed around the row, half above and half below.
                last = {'name': name, 'status': rest[si], 'reason': (inline or ' '.join(loose)).strip()[:120]}
                open_row = not inline
                loose = []
                cur_team['players'].append(last)
                continue
        if si is None and len(rest) == 1 and not RE_PLAYER.match(rest[0]):
            if last is not None and open_row:
                last['reason'] = (last['reason'] + ' ' + rest[0]).strip()[:120]; open_row = False
            else:
                loose.append(rest[0])
    if loose and last is not None:
        last['reason'] = (last['reason'] + ' ' + ' '.join(loose)).strip()[:120]
    return [g for g in games.values() if g['teams']]


def main():
    out = sys.argv[1]
    dump = sys.argv[sys.argv.index('--dump') + 1] if '--dump' in sys.argv else None
    url, t, data = newest()
    if not url:
        print('no report found in the last 6 hours'); sys.exit(1)
    with tempfile.TemporaryDirectory() as d:
        p = os.path.join(d, 'r.pdf'); open(p, 'wb').write(data)
        text = subprocess.run(['pdftotext', '-layout', p, '-'], capture_output=True, text=True, check=True).stdout
    if dump:
        open(dump, 'w').write(text)
    games = parse(text)
    rows = sum(len(tm['players']) for g in games for tm in g['teams'].values())
    res = {'at': dt.datetime.now(dt.timezone.utc).isoformat(timespec='seconds'), 'report': t.strftime('%Y-%m-%d %I:%M %p ET'),
           'reportKst': t.astimezone(ZoneInfo('Asia/Seoul')).strftime('%m/%d %H:%M'),
           'url': url, 'games': games}
    json.dump(res, open(out, 'w'), ensure_ascii=False, separators=(',', ':'))
    print(f'{url} -> {len(games)} games, {rows} players')
    if not games:
        sys.exit(2)


if __name__ == '__main__':
    main()
