import json,sys,os,gzip,datetime
O=sys.argv[1];N=int(os.environ.get('N','0'))
def L(p):
    b=open(p,'rb').read()
    try:b=gzip.decompress(b)
    except Exception:pass
    return json.loads(b)
def T(z):return datetime.datetime.fromisoformat(z.replace('Z','+00:00'))
EAST=set('ATL BOS BKN CHA CHI CLE DET IND MIA MIL NY ORL PHI TOR WSH'.split());R={};out=[]
for i in range(N):
    d=L(f'{O}/espn_{i}.json');comp=d['header']['competitions'][0];tm={c['homeAway']:c for c in comp['competitors']};g=T(comp['date'])
    x=[f"### {tm['away']['team']['abbreviation']} @ {tm['home']['team']['abbreviation']}  {comp['date']}"]
    for ha in ('home','away'):
        c=tm[ha];x.append(f"{ha} {c['team']['displayName']} "+' / '.join(f"{r.get('type','')}:{r.get('summary','')}" for r in c.get('record',[])))
        t=[r['summary'] for r in c.get('record',[]) if r.get('type')=='total']
        if t:w,l=map(int,t[0].split('-'));R[c['team']['abbreviation']]=(w,l)
    for t in d['boxscore']['teams']:
        s={q['abbreviation']:q['displayValue'] for q in t['statistics']};x.append(f"  {t['team']['abbreviation']} PPG {s.get('PTS')} OPP {s.get('OPP PPG')} L10 {s.get('L10')} STRK {s.get('STRK')} 3P {s.get('3P%')} REB {s.get('REB')}")
    for lf in d.get('lastFiveGames',[]):
        ev=lf.get('events',[]);last=max([T(e['gameDate']) for e in ev if e.get('gameDate')],default=None)
        x.append(f"  last5 {lf['team']['abbreviation']}: "+' | '.join(f"{e.get('gameDate','')[:10]} {e.get('atVs','')}{e.get('opponent',{}).get('abbreviation','')} {e.get('gameResult','')} {e.get('score','')}" for e in ev)+(f"  [days since last {(g-last).total_seconds()/86400:.1f}; 1.0 = back-to-back]" if last else ''))
    for ss in d.get('seasonseries',[]):
        x.append(f"  series {ss.get('summary')}: "+' | '.join(e['date'][:10]+' '+' '.join(f"{c['team']['abbreviation']}{c.get('score','')}{'(H)' if c['homeAway']=='home' else ''}" for c in e.get('competitors',[])) for e in ss.get('events',[])))
    for inj in d.get('injuries',[]):
        x.append(f"  inj {inj['team']['abbreviation']}: "+'; '.join(f"{q['athlete']['displayName']}({q.get('status')}, {q.get('details',{}).get('type','')}, ret {q.get('details',{}).get('returnDate','')})" for q in inj.get('injuries',[])))
    pr=d.get('predictor') or {};x.append(f"  ESPN BPI home win {pr.get('homeTeam',{}).get('gameProjection')}%")
    for pc in d.get('pickcenter',[])[:1]:x.append(f"  line {pc['provider']['name']}: {pc.get('details')} O/U {pc.get('overUnder')}")
    for ld in d.get('leaders',[]):
        x.append(f"  leaders {ld['team']['abbreviation']}: "+' ; '.join(f"{c.get('displayName')} {c['leaders'][0]['athlete']['displayName']} {c['leaders'][0].get('displayValue')}" for c in ld.get('leaders',[])[:3] if c.get('leaders')))
    out.append('\n'.join(x))
for nm,S in (('East',EAST),('West',set(R)-EAST)):
    q=sorted([t for t in R if t in S],key=lambda t:(-R[t][0]/max(1,sum(R[t])),-R[t][0]))
    out.append(nm+' (teams playing today only): '+' '.join(f"{i+1}.{t}({R[t][0]}-{R[t][1]})" for i,t in enumerate(q)))
print('\n\n'.join(out))
