"""
Adds a `viz` block to every product in catalog.json: the sizes the 3D visualizer offers
(in inches) plus a procedural fallback style (tint / frost / pattern / privacy / light).
usage: python3 vizdata.py <out_dir>
"""
import json, re, sys

OUT = sys.argv[1]
P = json.load(open(f'{OUT}/catalog.json'))

FRAC = {'½': .5, '¼': .25, '¾': .75, '⅛': .125, '⅜': .375, '⅝': .625, '⅞': .875}
def num(s):
    s = s.strip()
    m = re.match(r'^(\d+)-(\d+)/(\d+)$', s)
    if m: return int(m[1]) + int(m[2]) / int(m[3])
    m = re.match(r'^(\d+(?:\.\d+)?)\s*([½¼¾⅛⅜⅝⅞])?$', s)
    if m: return float(m[1]) + FRAC.get(m[2] or '', 0)
    m = re.match(r'^(\d+)/(\d+)$', s)
    if m: return int(m[1]) / int(m[2])
    return None

DIM = r'(\d+(?:\.\d+)?(?:-\d+/\d+)?\s*[½¼¾⅛⅜⅝⅞]?)'
def triples(text, unit):
    if unit == 'cm':
        rx = DIM + r'\s*cm\s*[x×]\s*' + DIM + r'\s*cm\s*[x×]\s*' + DIM + r'\s*cm'
    else:
        rx = DIM + r'\s*[”"]?\s*[x×X]\s*' + DIM + r'\s*[”"]?\s*[x×X]\s*' + DIM + r'\s*[”"]'
    return [tuple(num(v) for v in m) for m in re.findall(rx, text)]

def fmt(v):
    return f'{v:g}'

def sizes_for(p):
    cat = p['category']
    text = ' | '.join(p.get('sizes', []))
    out = []
    cm = triples(text, 'cm')
    inch = triples(text, 'in')
    nominal_us = cat in ('thinline', 'premiere', 'high-performance', 'pre-assembled', 'lightwise-systems')
    if cat == 'solid-glass-brick' and inch:
        a, b, c = inch[0]
        out.append(dict(label=f'{fmt(c)}" × {fmt(b)}" brick', w=c, h=b, depth=a))
    elif cm:
        for (w, h, d), i in zip(cm, range(99)):
            lab = f'{fmt(w)}×{fmt(h)}×{fmt(d)} cm'
            if i < len(inch): lab += f' ({fmt(inch[i][0])}"×{fmt(inch[i][1])}")'
            out.append(dict(label=lab, w=round(w / 2.54, 3), h=round(h / 2.54, 3), depth=round(d / 2.54, 3)))
    elif inch:
        for w, h, d in dict.fromkeys(inch):
            act = (lambda v: v - 0.25) if nominal_us and w >= 4 and float(w).is_integer() else (lambda v: v)
            out.append(dict(label=f'{fmt(w)}×{fmt(h)}×{fmt(d)}"', w=act(w), h=act(h), depth=d - (0.125 if nominal_us else 0)))
    if not out:
        m = re.search(r'R?\s?(\d{2})/(\d+)', p['name'])
        if cat == 'pavers-orbis' and m:
            d = int(m[1]); out.append(dict(label=f'Ø{d} cm', w=d / 2.54, h=d / 2.54, depth=int(m[2]) / 2.54))
        elif cat == 'pre-assembled' or cat == 'thinline':
            out.append(dict(label='8×8×3"', w=7.75, h=7.75, depth=3.125))
        elif cat == 'myminiglass':
            out.append(dict(label='6×6×3"', w=5.75, h=5.75, depth=3.0))
        else:
            out.append(dict(label='8×8×4"', w=7.75, h=7.75, depth=3.875))
    for i, s in enumerate(out):
        s['id'] = f"s{i}"
        for k in ('w', 'h', 'depth'): s[k] = round(s[k], 3)
    return out

TINT = {
    'blue': '#2856A8', 'azure': '#4AA8D8', 'green': '#5DB65A', 'turquoise': '#2E9C93', 'grey': '#7A8389', 'brown': '#8B7048',
    'pink': '#E08AA0', 'emerald': '#1F7A4A', 'bronze': '#9A6B3A', 'red': '#C61C2C', 'yellow': '#E8B80C', 'violet': '#4A2A8A',
    'orange': '#E8731C', 'ruby': '#A3123F', 'siena': '#9E6B24', 'nordica': '#3A4046', 'nero': '#1B1D20', 'black': '#141518',
    'licorice': '#1B1D20', 'blueberry': '#2858D8', 'mint': '#4CD693', 'cherry': '#D81C58', 'apricot': '#E38D26', 'vanilla': '#D4BF78',
    'ardesia': '#3D4247', 'bianco': '#F1F1EE', 'cedro': '#E9D34A', 'scarlatto': '#D3202A', 'indaco': '#5A3AA8', 'cobalto': '#2F6FD6',
    'tortora': '#8A6E62', 'avorio': '#E9DFCF', 'ocra': '#F09A2A', 'oro': '#F2C01A', 'magenta': '#E0457F', 'kiwi': '#C9DF5A',
    'muschio': '#A9D69A', 'smeraldo': '#1E8A5C', 'malva': '#D58AC0', 'agata': '#8B8580', 'ambra': '#F28C2A', 'amethista': '#7A3AD8',
    'berillo': '#A8DC7A', 'citrino': '#F2E05A', 'corallo': '#F25A9A', 'giada': '#1E9A64', 'malachite': '#5AC08A', 'rubino': '#C8102E',
    'topazio': '#F2B01A', 'tormalina': '#D07AD8', 'zaffro': '#3A7AE0', 'white': '#F2F4F5', 'cloudy': '#EEF2F4',
}

def style_for(p):
    n = p['name'].lower() + ' ' + p.get('group', '').lower() + ' ' + (p.get('color') or '').lower()
    pat = 'wave'
    for kw, k in [('clarity', 'clear'), ('clearview', 'clear'), ('vistabrik', 'clear'), ('vetropieno', 'clear'), ('smooth', 'clear'),
                  ('arctic', 'frosted'), ('ice', 'frosted'), ('frosted', 'frosted'), ('sahara', 'frosted'), ('satinated', 'frosted'),
                  ('stippled', 'frosted'), ('spray', 'light-diffusing'), ('light diffusing', 'light-diffusing'),
                  ('reeded', 'reeded'), ('paralline', 'reeded'), ('doric', 'reeded'), ('argus', 'reeded'), ('endura', 'cross-ribbed'),
                  ('cross', 'cross-ribbed'), ('tartan', 'cross-ribbed'), ('diamond', 'diamond'), ('inca', 'diamond'), ('lozenge', 'diamond'),
                  ('aktis', 'prism'), ('pyramid', 'prism'), ('alpha', 'circle'), ('circles', 'circle'), ('orbis', 'circle'), ('r19', 'circle'),
                  ('nubio', 'nubio'), ('cortina', 'cortina'), ('icescapes', 'cortina'), ('sponge', 'cortina'), ('savona', 'cortina')]:
        if kw in n: pat = k; break
    tint = '#EEF4F7'
    col = (p.get('color') or '').lower()
    for k, v in TINT.items():
        if k in col or (not col and re.search(rf'\b{k}\b', p['name'].lower())): tint = v; break
    coloured = tint != '#EEF4F7' and tint not in ('#F2F4F5', '#F1F1EE', '#EEF2F4', '#E9DFCF')
    frost = {'frosted': 0.7, 'light-diffusing': 0.35}.get(pat, 0.08)
    privacy = {'clear': 'Low', 'circle': 'Low', 'wave': 'Medium', 'reeded': 'Medium', 'cross-ribbed': 'High', 'diamond': 'High',
               'prism': 'Maximum', 'nubio': 'High', 'cortina': 'High', 'frosted': 'Maximum', 'light-diffusing': 'Maximum'}[pat]
    light = {'Low': 88, 'Medium': 78, 'High': 68, 'Maximum': 58}[privacy]
    if coloured: light = max(15, light - 35)
    return dict(pattern=pat, tint=tint, frost=frost, privacy=privacy, light=light)

FRAME = {'pre-assembled': 'vinyl', 'lightwise-systems': 'vinyl', 'myminiglass': 'vinyl', 'doric': 'vinyl', 'decobloc': 'vinyl'}
# LightWise systems are shown on the wall with the block they are built from
TEXTURE_FROM = {
    'hurricane-resistant-glass-block-windows': 'nubio-thickset-90',
    'tornado-resistant-glass-block-windows': 'vistabrik-8-x-8-x-3',
    'blast-resistant-glass-block-panels': 'clarity-thickset-90',
    'security-detention-windows': 'vistabrik-8-x-8-x-3-stippled',
    'commercial-glass-block-panels': 'premiere-nubio',
    'solar-wall-tubes': 'vistabrik-8-x-8-x-3',
    'horizontal-precast-concrete-panels': 'paver-bg-clearview-19x19x8cm',
}
by_slug = {p['slug']: p for p in P}
for p in P:
    src = by_slug.get(TEXTURE_FROM.get(p['slug'], ''), p)
    p['viz'] = dict(sizes=sizes_for(p), style=style_for(src), frame=FRAME.get(p['category'], 'mortar'), face=src.get('face', p.get('face')))
missing = [k for k, v in TEXTURE_FROM.items() if v not in by_slug]
json.dump(P, open(f'{OUT}/catalog.json', 'w'), indent=1, ensure_ascii=False)
print('viz added; missing texture refs:', missing)
for p in P[::17]: print(p['slug'], [s['label'] for s in p['viz']['sizes']], p['viz']['style']['pattern'])
