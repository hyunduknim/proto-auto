#!/usr/bin/env python3
"""R768: API-Football (owner's paid Pro plan, 7,500 calls/day) -> short per-fixture summary for the Worker.
Every run: fixtures + injuries for today and tomorrow (KST) in the leagues Betman lists, and the starting XI of games
that kick off within the next 75 minutes (once per team, cached). Output: af_soccer.json. The key never leaves the env."""
import json, os, sys, time, urllib.request, urllib.parse, datetime

KEY = os.environ.get('AF_KEY', '').strip().strip('"').strip("'")
BASE = 'https://v3.football.api-sports.io'
CACHE, OUT = sys.argv[1], sys.argv[2]
# leagues Betman usually lists (API-Football ids)
LEAGUES = {39, 40, 41, 140, 141, 135, 136, 78, 79, 61, 62, 88, 94, 144, 179, 203, 197, 218, 207, 113, 103, 119, 106, 235,
           253, 262, 71, 128, 292, 293, 98, 99, 188, 169, 307, 2, 3, 848, 17, 4, 1, 5, 9, 10, 32, 34, 30, 29, 31}
KST = datetime.timezone(datetime.timedelta(hours=9))
calls = 0
bad = set()  # R1395: paths that came back refused or not at all in this run

def get(path, **q):
    global calls
    url = BASE + path + ('?' + urllib.parse.urlencode(q) if q else '')
    req = urllib.request.Request(url, headers={'x-apisports-key': KEY})
    for i in range(3):
        try:
            with urllib.request.urlopen(req, timeout=40) as r:
                calls += 1
                d = json.load(r)
                if d.get('errors'):
                    bad.add(path)
                    print('api errors', path, list(d['errors'])[:3] if isinstance(d['errors'], dict) else d['errors'])
                return d
        except Exception as e:
            print('retry', path, type(e).__name__); time.sleep(2 + i * 3)
    bad.add(path)
    return {'response': []}

# R1395 (형님 12/29 08:13 "연장 안함 인제 유료 API는 한개로만 하는걸로"): the paid plan ends about 1/3. From then on (or whenever API-Football refuses or does
# not answer) the same file is written from free sources — tools/apifootball/espn_soccer.py. Checked every run, so nothing has to be switched by hand.
def paid():
    """False = free plan (100 calls a day: too few for this file, and no current season), None = could not tell. /status is not counted."""
    try:
        with urllib.request.urlopen(urllib.request.Request(BASE + '/status', headers={'x-apisports-key': KEY}), timeout=20) as r:
            q = ((json.load(r).get('response') or {}) or {}).get('requests') or {}
        lim = int(q.get('limit_day') or 0)
        return None if not lim else lim >= 1000
    except Exception as e:
        print('status', type(e).__name__); return None

# R1395b (형님 12/29 08:17 "사이트검색이나 깃허브 이런데에 자료가 있지않나?"): API-Football's own guide says the free plan opens every endpoint, 100 calls a day. So its
# 결장 list by date is still asked for the leagues without another free list: today and tomorrow every 2 hours (2~6 calls), 75 calls a day at most. If the free plan refuses
# it, nothing breaks: those leagues keep saying 정보 없음 and it is asked again 2 hours later.
def _tk(n):
    import unicodedata
    n = unicodedata.normalize('NFKD', str(n or '')).encode('ascii', 'ignore').decode().lower()
    for x, y in (('utd', 'united'), ('qpr', 'queens park rangers'), ('wolves', 'wolverhampton')): n = n.replace(x, y) if x in n.split() else n
    return [w for w in ''.join(c if c.isalnum() else ' ' for c in n).split() if w not in ('fc', 'afc', 'cf', 'sc', 'ac', 'the', 'de', 'and')]
def same_team(a, b):
    A, B = _tk(a), _tk(b)
    if not A or not B: return False
    if len(A) > len(B): A, B = B, A
    return all(any(x == y or (len(x) >= 3 and y.startswith(x)) or (len(y) >= 3 and x.startswith(y)) for y in B) for x in A)
def same_man(a, b):
    A, B = _tk(a), _tk(b)
    return bool(A and B) and A[-1] == B[-1] and A[0][0] == B[0][0]
def free_inj(C, out, now):
    F = C.setdefault('finj', {}); day = datetime.datetime.fromtimestamp(now, datetime.timezone.utc).strftime('%Y-%m-%d')
    if F.get('day') != day: F.update({'day': day, 'n': 0})
    if KEY and now - F.get('at', 0) >= 2 * 3600 and F['n'] <= 60:
        F['at'] = now; rows, c0 = [], calls; today = datetime.datetime.fromtimestamp(now, KST).date()
        for d in (str(today), str(today + datetime.timedelta(days=1))):
            page = 1
            while page <= 7:
                bad.discard('/injuries'); j = get('/injuries', date=d, timezone='Asia/Seoul', **({'page': page} if page > 1 else {}))
                if '/injuries' in bad: break
                rows += [[int((x.get('fixture') or {}).get('timestamp') or 0), (x.get('league') or {}).get('id'), (x.get('team') or {}).get('name'), (x.get('player') or {}).get('name'), (x.get('player') or {}).get('type'), (x.get('player') or {}).get('reason'), (x.get('player') or {}).get('id')] for x in j.get('response', [])]
                if page >= (((j.get('paging') or {}).get('total')) or 1): break
                page += 1
        F['n'] += max(1, calls - c0)
        if rows: F['rows'] = rows; F['got'] = now
        print('free 결장 list: rows', len(rows), 'calls today', F['n'])
    if now - F.get('got', 0) > 12 * 3600: return
    n = 0
    for g in out['fx']:
        if not g.get('injNA'): continue
        R = {'h': [], 'a': []}
        for t, lid, team, name, ty, why, pid in F.get('rows') or []:
            if lid != g['lgid'] or abs(t - g['t'] / 1000) > 1800: continue
            sd = 'h' if same_team(team, g['h']) else 'a' if same_team(team, g['a']) else None
            if not sd or any(r[3] == pid for r in R[sd]): continue
            row = [name, ty, why, pid]; k = next((v for v in (((C.get('espn') or {}).get('ros') or {}).get(g['slug'] + ':' + g[sd + 'id']) or {}).get('key', {}).values() if same_man(name, v[0])), None)
            if k: row.append({'key': 1, 'st': k[1]})
            R[sd].append(row)
        if R['h'] or R['a']: g['inj'] = R; g['injNA'] = False; g['injSrc'] = 'API-Football 무료'; n += 1
    print('free 결장 list: games filled', n)

def free(cache, why):
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    import espn_soccer
    out = espn_soccer.build(cache)
    try: free_inj(cache, out, time.time())
    except Exception as e: print('free 결장 list', type(e).__name__, str(e)[:60])
    json.dump(cache, open(CACHE, 'w'))
    if not out.pop('ok'):
        print('free sources mostly unreachable: the last file stays'); return 1
    out['why'] = why; json.dump(out, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
    return 0

def main():
    try: cache = json.load(open(CACHE))
    except Exception: cache = {}
    if not KEY or os.environ.get('AF_OFF') or paid() is False:
        return free(cache, 'no paid plan')
    lu_cache = cache.get('lu', {})
    now = time.time()
    today = datetime.datetime.now(KST).date()
    dates = [str(today), str(today + datetime.timedelta(days=1))]
    fx = {}
    for d in dates:
        for f in get('/fixtures', date=d, timezone='Asia/Seoul').get('response', []):
            lg = f.get('league', {})
            if lg.get('id') not in LEAGUES: continue
            t = f['fixture'].get('timestamp') or 0
            if t < now - 3 * 3600 or t > now + 40 * 3600: continue
            fx[f['fixture']['id']] = {'id': f['fixture']['id'], 't': t * 1000, 'lg': lg.get('name'), 'lgid': lg.get('id'), 'cc': lg.get('country'),
                                      'h': f['teams']['home']['name'], 'a': f['teams']['away']['name'],
                                      'hid': f['teams']['home']['id'], 'aid': f['teams']['away']['id'],
                                      'st': f['fixture'].get('status', {}).get('short'), 'inj': {'h': [], 'a': []}, 'lu': None,
                                      'season': lg.get('season')}
    if not fx and '/fixtures' in bad:
        return free(cache, 'API-Football refused or silent')
    # R888 (owner 11/13 "해외축구 결장자가 있는걸로 아는데 왜 사이트엔 없다고 나오는지"): API-Football does not publish injury
    # lists for every competition (Nations League, friendlies, Segunda, J2 … have coverage.injuries = false). Those fixtures
    # are marked injNA so the site says "결장 정보 없음" instead of "결장 없음". Coverage is cached for 7 days per league/season.
    cov = cache.get('cov', {})
    for key in {(g['lgid'], g['season']) for g in fx.values() if g.get('lgid') and g.get('season')}:
        k = f"{key[0]}:{key[1]}"
        if not (cov.get(k) and now - cov[k].get('at', 0) < 7 * 86400):
            r = get('/leagues', id=key[0], season=key[1]).get('response', [])
            inj = None
            for x in r[:1]:
                for se in x.get('seasons') or []:
                    if se.get('year') == key[1]: inj = bool((se.get('coverage') or {}).get('injuries'))
            cov[k] = {'at': now, 'inj': inj}
    cache['cov'] = cov
    for g in fx.values():
        c = cov.get(f"{g.get('lgid')}:{g.get('season')}")
        if c and c.get('inj') is False: g['injNA'] = True
    # injuries by date (paged)
    for d in dates:
        page = 1
        while page <= 10:
            j = get('/injuries', date=d, timezone='Asia/Seoul', page=page) if page > 1 else get('/injuries', date=d, timezone='Asia/Seoul')
            for x in j.get('response', []):
                fid = (x.get('fixture') or {}).get('id'); g = fx.get(fid)
                if not g: continue
                side = 'h' if x['team']['id'] == g['hid'] else 'a' if x['team']['id'] == g['aid'] else None
                if not side: continue
                p = x.get('player') or {}
                row = [p.get('name'), p.get('type'), p.get('reason'), p.get('id')]
                if row not in g['inj'][side]: g['inj'][side].append(row)
            tot = ((j.get('paging') or {}).get('total')) or 1
            if page >= tot: break
            page += 1
    # R1395: an injury call that was refused is "정보 없음", never "없음"
    if '/injuries' in bad:
        for g in fx.values():
            if not g['inj']['h'] and not g['inj']['a']: g['injNA'] = True
    # R832 (owner 11/7: "주전결장있는데 왜 없다고 나오는지? 유료 API 결장자 소식 안나오나?"): API-Football fills a fixture's
    # injury list only close to kick-off, so until then a team with an empty list takes the absentees of its latest
    # listed game this season (injuries/illness/suspensions; not a one-off coach's decision), marked as carried over.
    tinj = cache.get('tinj', {})
    for g in fx.values():
        if not (now - 3 * 3600 < g['t'] / 1000 < now + 30 * 3600) or not g.get('season'): continue
        for side, tid in (('h', g['hid']), ('a', g['aid'])):
            if g['inj'][side]: continue
            k = f"{tid}:{g['season']}"
            e = tinj.get(k)
            if not (e and now - e.get('at', 0) < 12 * 3600):  # R840: 12h to save the daily limit
                rows = get('/injuries', team=tid, season=g['season']).get('response', [])
                last = {}
                for x in rows:
                    fxi = x.get('fixture') or {}; ts = fxi.get('timestamp') or 0
                    if ts >= g['t'] / 1000 - 3600: continue
                    last.setdefault(ts, []).append(x)
                lt = max(last) if last else 0
                keep = []
                for x in last.get(lt, []):
                    pl = x.get('player') or {}
                    if (pl.get('reason') or '') in ("Coach's decision", 'Rest', 'Red Card'): continue
                    if any(r[3] == pl.get('id') for r in keep): continue
                    keep.append([pl.get('name'), 'Carried', pl.get('reason'), pl.get('id')])
                e = tinj[k] = {'at': now, 'lt': lt, 'rows': keep}
            if e['rows'] and now - e['lt'] < 21 * 86400:
                seen = set(); g['inj'][side] = [list(r) for r in e['rows'] if not (r[3] in seen or seen.add(r[3]))]; g.setdefault('injFrom', {})[side] = 'last'
    cache['tinj'] = {k: v for k, v in tinj.items() if now - v.get('at', 0) < 48 * 3600}
    # starting XI for games within 75 minutes (cached once published)
    for fid, g in fx.items():
        k = str(fid)
        if k in lu_cache: g['lu'] = lu_cache[k]; continue
        if not (now - 2 * 3600 < g['t'] / 1000 < now + 75 * 60): continue
        r = get('/fixtures/lineups', fixture=fid).get('response', [])
        if len(r) >= 2:
            lu = {}
            for t in r:
                side = 'h' if t['team']['id'] == g['hid'] else 'a'
                lu[side] = {'f': t.get('formation'), 'xi': [p['player']['name'] for p in t.get('startXI', [])], 'ids': [p['player'].get('id') for p in t.get('startXI', [])]}
            g['lu'] = lu_cache[k] = lu
    cache['lu'] = {k: v for k, v in lu_cache.items() if int(k) in fx}
    # R778 (owner paid for Pro: make it count) — per team: who the regulars are (season starts/minutes/goals), home/away goal averages
    # and form (cached 20 h); per fixture: API-Football's own 1X2 prediction (cached 6 h). Only fixtures in the next 30 h.
    ros, tst, prd = cache.get('ros', {}), cache.get('tst', {}), cache.get('prd', {})
    fresh = lambda e, h: e and now - e.get('at', 0) < h * 3600
    for g in fx.values():
        if not (now - 3 * 3600 < g['t'] / 1000 < now + 30 * 3600) or not g.get('season'): continue
        for side, tid in (('h', g['hid']), ('a', g['aid'])):
            k = f"{tid}:{g['lgid']}:{g['season']}"
            if not fresh(ros.get(k), 20):
                pl, page = {}, 1
                while page <= 4:
                    j = get('/players', team=tid, season=g['season'], page=page)
                    for x in j.get('response', []):
                        pid = (x.get('player') or {}).get('id'); st = [z for z in x.get('statistics', []) if (z.get('team') or {}).get('id') == tid]
                        if not pid or not st: continue
                        lu_ = sum((z.get('games') or {}).get('lineups') or 0 for z in st); mn = sum((z.get('games') or {}).get('minutes') or 0 for z in st)
                        gl = sum((z.get('goals') or {}).get('total') or 0 for z in st); asst = sum((z.get('goals') or {}).get('assists') or 0 for z in st)
                        pos = (st[0].get('games') or {}).get('position')
                        if lu_ or mn: pl[str(pid)] = [x['player'].get('name'), lu_, mn, gl, asst, pos]
                    if page >= ((j.get('paging') or {}).get('total') or 1): break
                    page += 1
                mx = max([v[1] for v in pl.values()] or [0])
                ros[k] = {'at': now, 'n': mx, 'key': {pid: v for pid, v in pl.items() if mx and v[1] >= 0.6 * mx}}
            r = ros[k]; g.setdefault('key', {})[side] = {'n': r['n'], 'ids': list(r['key'].keys())[:16]}
            for row in g['inj'][side]:
                v = r['key'].get(str(row[3])) if len(row) > 3 else None
                if v: row.append({'key': 1, 'st': v[1], 'g': v[3], 'a': v[4], 'pos': v[5]})
            if g.get('lu') and g['lu'].get(side):
                xi = set(str(i) for i in g['lu'][side].get('ids') or [])
                g['lu'][side]['miss'] = [r['key'][pid][0] for pid in r['key'] if xi and pid not in xi][:8]
            k2 = f"{tid}:{g['lgid']}:{g['season']}"
            if not fresh(tst.get(k2), 20):
                j = get('/teams/statistics', league=g['lgid'], season=g['season'], team=tid).get('response') or {}
                gg = j.get('goals') or {}
                av = lambda a, b: float((((gg.get(a) or {}).get('average') or {}).get(b)) or 0)
                tst[k2] = {'at': now, 'form': (j.get('form') or '')[-5:], 'gf': [av('for', 'home'), av('for', 'away')], 'ga': [av('against', 'home'), av('against', 'away')],
                           'pl': [((j.get('fixtures') or {}).get('played') or {}).get('home') or 0, ((j.get('fixtures') or {}).get('played') or {}).get('away') or 0]}
            g.setdefault('ts', {})[side] = {kk: vv for kk, vv in tst[k2].items() if kk != 'at'}
        kp = str(g['id'])
        if not fresh(prd.get(kp), 6):
            r0 = (get('/predictions', fixture=g['id']).get('response') or [{}])[0]
            pc = ((r0.get('predictions') or {}).get('percent')) or {}
            num = lambda v: float(str(v or '0').rstrip('%') or 0) / 100
            prd[kp] = {'at': now, 'h': num(pc.get('home')), 'd': num(pc.get('draw')), 'a': num(pc.get('away')), 'uo': (r0.get('predictions') or {}).get('under_over')}
        g['pred'] = {kk: vv for kk, vv in prd[kp].items() if kk != 'at'}
    # R1106 (owner 12/10 23:50 "축구에 이런 데이터자료 다 넣어달라고" — 슈팅·유효슈팅·허용 슈팅·점유율·코너킥 on every soccer card):
    # each team's last 5 finished games (list cached 12 h per team) and their match statistics (cached for good per fixture),
    # averaged into g['st5'][side]. At most 160 new calls per run so the daily plan is never strained.
    tl = cache.setdefault('tl', {}); fst = cache.setdefault('fst', {}); budget = [160]
    def team_last(tid):
        k = str(tid); e = tl.get(k)
        if e and now - e.get('at', 0) < 12 * 3600: return e['ids']
        if budget[0] <= 0: return e['ids'] if e else []
        budget[0] -= 1
        r = get('/fixtures', team=tid, last=5, status='FT-AET-PEN').get('response', [])
        ids = [x['fixture']['id'] for x in r if x.get('fixture')]
        tl[k] = {'at': now, 'ids': ids}; return ids
    def fix_stats(fid):
        k = str(fid)
        if k in fst: return fst[k]
        if budget[0] <= 0: return None
        budget[0] -= 1
        r = get('/fixtures/statistics', fixture=fid).get('response', [])
        out = {}
        for t in r:
            tid = str((t.get('team') or {}).get('id'))
            st = {str(x.get('type')): x.get('value') for x in t.get('statistics') or []}
            num = lambda v: (float(str(v).rstrip('%')) if v not in (None, '') else None)
            try: out[tid] = {'sh': num(st.get('Total Shots')), 'sot': num(st.get('Shots on Goal')), 'pos': num(st.get('Ball Possession')), 'cor': num(st.get('Corner Kicks'))}
            except Exception: pass
        fst[k] = {'at': now, 's': out}; return fst[k]
    for g in sorted(fx.values(), key=lambda g: g['t']):
        if g['t'] / 1000 > now + 40 * 3600: continue
        for side, tid in (('h', g['hid']), ('a', g['aid'])):
            acc = {'sh': [], 'sot': [], 'sha': [], 'sota': [], 'pos': [], 'cor': []}
            for fid in team_last(tid):
                e = fix_stats(fid)
                if not e or not e.get('s'): continue
                me = e['s'].get(str(tid)); op = [v for kk, v in e['s'].items() if kk != str(tid)]
                if not me: continue
                op = op[0] if op else {}
                for kk, v in (('sh', me.get('sh')), ('sot', me.get('sot')), ('pos', me.get('pos')), ('cor', me.get('cor')), ('sha', op.get('sh')), ('sota', op.get('sot'))):
                    if v is not None: acc[kk].append(v)
            if acc['sh']:
                g.setdefault('st5', {})[side] = {'n': len(acc['sh']), **{kk: round(sum(v) / len(v), 1) for kk, v in acc.items() if v}}
    cache['tl'] = {k: v for k, v in tl.items() if now - v.get('at', 0) < 3 * 86400}
    cache['fst'] = {k: v for k, v in fst.items() if now - v.get('at', 0) < 30 * 86400}
    cache['ros'] = {k: v for k, v in ros.items() if now - v.get('at', 0) < 48 * 3600}
    cache['tst'] = {k: v for k, v in tst.items() if now - v.get('at', 0) < 48 * 3600}
    cache['prd'] = {k: v for k, v in prd.items() if now - v.get('at', 0) < 24 * 3600}
    json.dump(cache, open(CACHE, 'w'))
    out = {'at': datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'), 'calls': calls,
           'fx': sorted(fx.values(), key=lambda g: g['t'])}
    json.dump(out, open(OUT, 'w'), ensure_ascii=False, separators=(',', ':'))
    print('fixtures', len(out['fx']), 'injured', sum(len(g['inj']['h']) + len(g['inj']['a']) for g in out['fx']),
          'lineups', sum(1 for g in out['fx'] if g['lu']), 'calls', calls)
    return 0

if __name__ == '__main__':
    sys.exit(main())
