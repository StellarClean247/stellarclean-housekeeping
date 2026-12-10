#!/usr/bin/env python3
"""Assemble one daily horoscope edition and insert it into index.html.

Usage:
  python3 tools/make_edition.py facts YYYY-MM-DD        # print sky facts, houses table and published events for that day
  python3 tools/make_edition.py add content.json        # build the edition from a content file and insert/replace it in index.html

content.json shape (everything else is filled in automatically from the sky and the embedded calendar):
{
 "date": "2026-12-10",
 "title": "Saturn Turns Direct",
 "phase": "Waxing crescent",            # short phase name for the Moon line
 "stars": "paragraph about fixed stars, or an honest 'none featured' line",
 "climate": ["paragraph 1", "paragraph 2", "paragraph 3"],
 "signs": [ {"headline":..., "reading":[...], "reset":..., "ritual":..., "affirmation":...}, ... 12 in zodiac order Aries..Pisces ]
}
"""
import json, sys, re, os, datetime as dt
sys.path.insert(0, os.path.dirname(__file__))
import sky

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX = os.path.join(ROOT, 'index.html')
SG = sky.SIGNS
GLYPH = {'Sun': '☉', 'Moon': '☽', 'Mercury': '☿', 'Venus': '♀', 'Mars': '♂', 'Jupiter': '♃', 'Saturn': '♄', 'Uranus': '♅', 'Neptune': '♆', 'Pluto': '♇'}
SIGNG = ['♈︎', '♉︎', '♊︎', '♋︎', '♌︎', '♍︎', '♎︎', '♏︎', '♐︎', '♑︎', '♒︎', '♓︎']
DATES = ['Mar 21–Apr 19', 'Apr 20–May 20', 'May 21–Jun 20', 'Jun 21–Jul 22', 'Jul 23–Aug 22', 'Aug 23–Sep 22', 'Sep 23–Oct 22', 'Oct 23–Nov 21', 'Nov 22–Dec 21', 'Dec 22–Jan 19', 'Jan 20–Feb 18', 'Feb 19–Mar 20']
HNAME = {1: 'Self & Identity', 2: 'Money & Values', 3: 'Communication', 4: 'Home & Family', 5: 'Creativity & Romance', 6: 'Daily Routines & Health', 7: 'Partnerships', 8: 'Transformation & Shared Resources', 9: 'Travel & Beliefs', 10: 'Career & Reputation', 11: 'Friends & Community', 12: 'Rest & the Unseen'}
ORD = {1: '1st', 2: '2nd', 3: '3rd'}
def ordn(n): return ORD.get(n, f'{n}th')
BODIES = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto']

def load():
    s = open(INDEX, encoding='utf-8').read()
    lines = s.split('\n')
    for i, l in enumerate(lines):
        if l.startswith('var D={'):
            D, end = json.JSONDecoder().raw_decode(l[6:])
            return s, lines, i, D, l[6 + end:]
    raise SystemExit('could not find var D= line')

def ds(d): return dt.date.fromisoformat(d)
def dlabel(d): x = ds(d); return x.strftime('%a %b ') + str(x.day)

def event_text(e):
    k = e['k']
    if k == 'aspect' and e.get('p') and len(e['p']) == 2:
        a, b = e['p']; sa, sb = e['sg']
        return f"{a} ({sa}) {e['asp']} {b} ({sb})"
    if k == 'station':
        direction = 'direct' if 'direct' in e['n'] else 'retrograde'
        return f"{e['p'][0]} stations {direction} at {e.get('deg','')} {e['sg'][0]}".replace('  ', ' ')
    return e['n']

def sky_state(iso, D):
    pos, rx = sky.positions(iso)
    events = D['cal']['events']
    # retrograde status from published stations (next station tells us what the planet is doing now)
    notes = {}
    for p in BODIES:
        if p in ('Sun', 'Moon'): continue
        nxt = [e for e in events if e['k'] == 'station' and e['p'] == [p] and (e['d'], e['t']) >= (iso, '')]
        nxt.sort(key=lambda e: e['d'])
        retro = rx.get(p, False)
        note = ''
        if nxt:
            e = nxt[0]; days = (ds(e['d']) - ds(iso)).days
            if 'direct' in e['n']: retro = True
            elif 'retrograde' in e['n']: retro = False
            when = dlabel(e['d'])[4:]
            if days <= 9:
                note = ('℞ · ' if retro else '') + (f"direct {when}" if 'direct' in e['n'] else f"turns retrograde {when}")
            elif retro: note = '℞'
        elif retro: note = '℞'
        if p == 'Pluto': note = (note + ' · ' if note else '') + 'approx.'
        notes[p] = note
    return pos, notes

def houses_for(sign_idx, pos):
    out = []
    for b in BODIES:
        si = int(pos[b] // 30); h = (si - sign_idx) % 12 + 1
        out.append({'body': b, 'glyph': GLYPH[b], 'sign': SG[si], 'house': h, 'label': f'{ordn(h)} house', 'name': HNAME[h]})
    return out

def facts(iso):
    s, lines, i, D, _ = load()
    pos, notes = sky_state(iso, D)
    print('SKY at noon ET', iso)
    for b in BODIES: print(f'  {b:8s} {sky.label(pos[b])}  {notes.get(b,"")}')
    m = D['cal']['moon'].get(iso); print('  Moon elongation/lit%/sign (calendar):', m)
    print('\nHOUSES (house number of each body for each sun sign):')
    for si, name in enumerate(SG):
        print(f'  {name:12s}', ', '.join(f"{b} {(int(pos[b]//30)-si)%12+1}" for b in BODIES))
    print('\nPUBLISHED EVENTS from the day through +6 days:')
    for e in D['cal']['events']:
        if iso <= e['d'] <= (ds(iso) + dt.timedelta(days=6)).isoformat():
            print(f"  {e['d']} {e['t'] or '(all day)':9s} [{e['v']}] {event_text(e)}")
    eds = sorted(x['date'] for x in D['horo']['editions']); print('\nEDITIONS present:', eds)

def build(c, D):
    iso = c['date']; pos, notes = sky_state(iso, D)
    events = D['cal']['events']
    moon_cal = D['cal']['moon'][iso]
    msign, mdeg = sky.fmt(pos['Moon'])[0], sky.fmt(pos['Moon'])
    lit = f"about {round(moon_cal[1])}%"
    # moon phase events for the day
    phase_events = [e for e in events if e['d'] == iso and e['k'] in ('phase', 'moonphase', 'lunation')]
    ev_today = [e for e in events if e['d'] == iso and e['k'] != 'meteor']
    moon_note = c.get('moon_note') or f"Moon in {msign}, about {round(moon_cal[1])}% lit (computed)"
    moon = {'sign': msign, 'deg': f"{mdeg[1]}°{mdeg[2]:02d}′", 'phase': c['phase'], 'lit': lit, 'note': moon_note}
    positions = []
    for b in BODIES:
        sgn, dg, mn = sky.fmt(pos[b])
        txt = f"{sgn} {dg}°{mn:02d}′"
        note = notes.get(b, '')
        positions.append([b, txt, note])
    aspects = []
    for e in sorted([e for e in events if e['d'] == iso], key=lambda e: e['t']):
        aspects.append([f"{dlabel(e['d'])}, {e['t']} ET" if e['t'] else dlabel(e['d']), event_text(e), e['v']])
    upcoming = [e for e in events if e['d'] > iso and e['k'] != 'meteor'][:3]
    for e in upcoming:
        aspects.append([f"{dlabel(e['d'])}, {e['t']} ET" if e['t'] else dlabel(e['d']), 'Next: ' + event_text(e), e['v']])
    signs = []
    assert len(c['signs']) == 12, 'need 12 signs'
    for si, sc in enumerate(c['signs']):
        hs = houses_for(si, pos)
        moonh = [h for h in hs if h['body'] == 'Moon'][0]['label']
        signs.append({'sign': SG[si], 'glyph': SIGNG[si], 'dates': DATES[si], 'headline': sc['headline'], 'reading': sc['reading'], 'reset': sc['reset'], 'ritual': sc['ritual'], 'affirmation': sc['affirmation'], 'houses': hs, 'moonHouse': moonh})
    return {'date': iso, 'title': c['title'], 'moon': moon, 'positions': positions, 'aspects': aspects, 'stars': c['stars'], 'climate': c['climate'], 'signs': signs}

def check(ed):
    bad = []
    txt = json.dumps(ed, ensure_ascii=False)
    if '—' in txt or '–' in re.sub(r'\d–\d|[A-Z][a-z]{2} \d+–[A-Z][a-z]{2} \d+', '', txt): bad.append('contains a dash used as punctuation (use commas or periods)')
    for s in ed['signs']:
        if not s['reading'] or not all(isinstance(p, str) and len(p) > 40 for p in s['reading']): bad.append(s['sign'] + ': reading too short')
        for k in ('headline', 'reset', 'ritual', 'affirmation'):
            if not s[k]: bad.append(f"{s['sign']}: missing {k}")
    if len(ed['climate']) < 2: bad.append('climate needs 2-3 paragraphs')
    return bad

def add(path):
    c = json.load(open(path, encoding='utf-8'))
    s, lines, i, D, tail = load()
    ed = build(c, D)
    bad = check(ed)
    if bad: raise SystemExit('VALIDATION FAILED:\n  ' + '\n  '.join(bad))
    eds = [e for e in D['horo']['editions'] if e['date'] != ed['date']] + [ed]
    eds.sort(key=lambda e: e['date'], reverse=True)
    D['horo']['editions'] = eds
    lines[i] = 'var D=' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + tail
    open(INDEX, 'w', encoding='utf-8').write('\n'.join(lines))
    print('Inserted edition', ed['date'], '| editions now:', [e['date'] for e in eds])

if __name__ == '__main__':
    if len(sys.argv) >= 3 and sys.argv[1] == 'facts': facts(sys.argv[2])
    elif len(sys.argv) >= 3 and sys.argv[1] == 'add': add(sys.argv[2])
    else: print(__doc__)
