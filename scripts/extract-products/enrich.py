"""
Fills in what the page layouts don't give block-by-block (all text taken from the PDF):
section descriptions for Basic Line grid pages, special-shape dimensions (p.9) + their dimension drawings,
Orbis sizes (p.58) and LightWise system sizes (pp.70-81).
usage: python3 enrich.py <out_dir> <pdf>     (run after reslug.py, before vizdata.py)
"""
import io, json, os, sys
import pymupdf
from PIL import Image

OUT, PDF = sys.argv[1], sys.argv[2]
P = json.load(open(f'{OUT}/catalog.json'))
doc = pymupdf.open(PDF)
by = {p['slug']: p for p in P}

BASIC_37 = ('The Basic Line is ideal for applications where glass block are chosen mainly for their prime function in design – '
            'the passage of light. With over 25+ patterns to choose from, this line offers the most diversity of any collection in the Seves Lines.')
BASIC_38 = ('By adding additional sizes, we help extend our customers’ vision. Intermix patterns and sizes using modularity to create '
            'one-of-a-kind walls and windows. Running bond designs with glass block are now available.')
for p in P:
    if p['category'] == 'basic-line' and not p.get('description'):
        p['description'] = BASIC_38 if p.get('sourcePage') == 38 else BASIC_37
        if p.get('group') == 'Half Blocks':
            p['description'] += ' Half blocks (19cm x 9cm x 8cm) finish walls and make running-bond layouts possible.'

# p.9 Special Shapes & Finishing Units — dimensions as drawn in the PDF; rect = dimension drawing (PDF points)
SHAPES = {
    'premiere-allbend': (['7 ¾” high · 22.5° · 3” / 4 ⅛” faces · 3 ⅞” deep'], 'Nubio / Cortina', (414, 194, 532, 260)),
    'premiere-90-radius-corner': (['7 ¾” high · 4 ¾” x 3 ⅞”'], 'Nubio / Cortina', (455, 276, 510, 350)),
    'premiere-endblock': (['7 ¾” x 7 ¾” x 3 ⅞”'], 'Nubio / Cortina', None),
    'premiere-double-end': (['7 ¾” x 7 ¾” x 3 ⅞”'], 'Nubio / Cortina', None),
    'premiere-90-sharp-corner-4-premiere': (['7 ¾” high · 5 ⅝” x 5 ⅝” · 3 ⅞” deep'], 'Nubio / Cortina / Clarity', None),
    'premiere-tridron': (['7 ¾” high · 45° · 2 ¼” face · 3 ⅞” deep'], 'Nubio / Cortina / Clarity', (440, 578, 534, 642)),
    'premiere-radial-tartan': (['7 ¾” x 7 ¾” x 3 ⅞” · 12.5°'], 'Tartan™', (436, 658, 552, 732)),
}
ENDBLOCK_RECT = (418, 362, 532, 416)

def drawing(page, rect, path):
    pix = doc[page - 1].get_pixmap(matrix=pymupdf.Matrix(5, 5), clip=pymupdf.Rect(rect), alpha=False)
    im = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB')
    bb = im.convert('L').point(lambda v: 255 if v < 235 else 0).getbbox()
    if bb: im = im.crop(bb)
    side = int(max(im.size) * 1.12)
    sq = Image.new('RGB', (side, side), 'white'); sq.paste(im, ((side - im.width) // 2, (side - im.height) // 2))
    sq.thumbnail((900, 900), Image.LANCZOS)
    sq.save(path, 'WEBP', quality=92, method=6)

for slug, (sizes, avail, rect) in SHAPES.items():
    p = by[slug]
    p['sizes'] = sizes
    p['availableIn'] = avail
    if slug == 'premiere-endblock': rect = ENDBLOCK_RECT
    if rect and not p.get('diagram'):
        rel = f'/images/products/premiere/{slug}-diagram.webp'
        drawing(9, rect, OUT + rel)
        p['diagram'] = rel

ORBIS = {
    'orbis-bg-r19-10': 'Ø 19cm x 10cm', 'orbis-bg-r19-10-sahara-2s': 'Ø 19cm x 10cm', 'orbis-bg-r19-10-sahara-1s': 'Ø 19cm x 10cm',
    'orbis-br-19-5': 'Ø 19cm x 5cm', 'orbis-br19-5-sahara-1s': 'Ø 19cm x 5cm',
    'orbis-br11-6-clearview': '11cm x 11cm x 6cm', 'orbis-br11-6-clearview-sahara-1s': '11cm x 11cm x 6cm',
}
for slug, s in ORBIS.items():
    by[slug]['sizes'] = [s]

LW = {
    'hurricane-resistant-glass-block-windows': ['Custom sizes in 8” increments', '6” base increment (Clarity only)', '6’ x 6’ · 4’ x 8’ · 4’ x 4’ tested'],
    'tornado-resistant-glass-block-windows': ['Various sizes', 'Steel frame with 8” x 8” laminated VISTABRIK®'],
    'blast-resistant-glass-block-panels': ['4’ x 4’ to 8’ x 8’ panels', 'Smaller and larger windows on request'],
    'security-detention-windows': ['4” x 8” x 3”', '6” x 8” x 3”', '8” x 8” x 3”', '8” x 8” x 3” Stippled'],
    'commercial-glass-block-panels': ['Custom panel sizes', '2-piece aluminum framing system'],
    'solar-wall-tubes': ['8” modules', '16” modules', 'Varying depths'],
    'horizontal-precast-concrete-panels': ['Custom precast panel sizes'],
}
for slug, s in LW.items():
    by[slug]['sizes'] = s

# Pre-Assembled: client wants the 'For Windows' wording on every product (slugs stay the same)
for p in P:
    if p['category'] == 'pre-assembled' and p['name'].startswith('LightWise® Residential Window – '):
        p['name'] = 'Pre-Assembled Glass Block For Windows – ' + p['name'].split('– ', 1)[1]
        p['group'] = 'Pre-Assembled Glass Block For Windows'

missing = [p['slug'] for p in P if not p.get('sizes') or not p.get('description')]
json.dump(P, open(f'{OUT}/catalog.json', 'w'), indent=1, ensure_ascii=False)
print('enriched; still missing sizes/description:', missing)
