"""
Build the product catalog from the Seves North American Design Guide PDF.
Every block becomes its own product with its own cropped image.

Output:
  OUT/images/products/<category>/<id>.webp   (+ <id>-diagram.webp for special shapes)
  OUT/catalog.json
"""
import json, os, re, sys, io
import pymupdf
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import hd

PDF = '/mnt/user-data/uploads/UPDATED-SGB-041-North-American-Design-Guide_pdf-4.pdf'
OUT = sys.argv[1]
IMG_DIR = os.path.join(OUT, 'images', 'products')
doc = pymupdf.open(PDF)
# A second copy with all text removed is used to render block photos, so captions
# that overlap a photo never end up inside the product image.
clean_doc = pymupdf.open(PDF)
_cleaned = set()
def textless(p):
    if p not in _cleaned:
        pg = clean_doc[p - 1]
        for b in pg.get_text('dict')['blocks']:
            if b['type'] != 0: continue
            for l in b['lines']:
                for sp in l['spans']:
                    if sp['text'].strip(): pg.add_redact_annot(pymupdf.Rect(sp['bbox']))
        pg.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE,
                            text=pymupdf.PDF_REDACT_TEXT_REMOVE)
        _cleaned.add(p)
    return clean_doc[p - 1]

# ---------------------------------------------------------------- helpers
_lines_cache, _imgs_cache = {}, {}

def lines(p):
    if p in _lines_cache: return _lines_cache[p]
    out = []
    for b in doc[p - 1].get_text('dict')['blocks']:
        if b['type'] != 0: continue
        for l in b['lines']:
            t = ' '.join(' '.join(s['text'] for s in l['spans']).split())
            if not t: continue
            s = max(l['spans'], key=lambda s: s['size'])
            x0, y0, x1, y1 = l['bbox']
            out.append(dict(t=t, x0=x0, y0=y0, x1=x1, y1=y1, cx=(x0 + x1) / 2, sz=round(s['size'], 1),
                            bold=('Bold' in s['font'] or 'Black' in s['font'] or bool(s['flags'] & 16))))
    _lines_cache[p] = out
    return out

def imgs(p):
    if p in _imgs_cache: return _imgs_cache[p]
    out, seen = [], set()
    for im in doc[p - 1].get_image_info(xrefs=True):
        x0, y0, x1, y1 = im['bbox']
        if not (25 <= x1 - x0 <= 420 and 25 <= y1 - y0 <= 260): continue
        k = (round(x0), round(y0), round(x1))
        if k in seen: continue
        seen.add(k)
        out.append(dict(x0=x0, y0=y0, x1=x1, y1=y1, xref=im['xref']))
    _imgs_cache[p] = out
    return out

def slug(s):
    s = s.replace('®', '').replace('™', '').replace('%', '').replace('°', '').replace('º', '').replace('˚', '')
    s = s.replace('”', 'in').replace('"', 'in').replace('½', '-5').replace('¾', '-75')
    return re.sub(r'-+', '-', re.sub(r'[^a-z0-9]+', '-', s.lower())).strip('-')

def clean(t):
    t = t.replace(' ,', ',').replace('  ', ' ')
    t = re.sub(r'\s+([.,])', r'\1', t)
    return t.strip()

def render(p, rect, path, pad=0.5, max_side=520, keep_text=False):
    """Render a PDF region at high zoom and save a trimmed webp on white."""
    page = doc[p - 1] if keep_text else textless(p)
    r = pymupdf.Rect(rect[0] - pad, rect[1] - pad, rect[2] + pad, rect[3] + pad) & page.rect
    pix = page.get_pixmap(matrix=pymupdf.Matrix(6, 6), clip=r, alpha=False)
    im = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB')
    # trim near-white margins
    g = im.convert('L').point(lambda v: 255 if v < 244 else 0)
    bb = g.getbbox()
    if bb:
        m = 8
        im = im.crop((max(0, bb[0] - m), max(0, bb[1] - m), min(im.width, bb[2] + m), min(im.height, bb[3] + m)))
    im.thumbnail((max_side, max_side), Image.LANCZOS)
    # pad to square on white so every card lines up
    side = max(im.size)
    sq = Image.new('RGB', (side, side), 'white')
    sq.paste(im, ((side - im.width) // 2, (side - im.height) // 2))
    os.makedirs(os.path.dirname(path), exist_ok=True)
    sq.save(path, 'WEBP', quality=88, method=6)

def native(p, xref, path, max_side=520):
    """Extract an embedded image (with its transparency mask) onto white — used where photos overlap."""
    pix = pymupdf.Pixmap(doc, xref)
    smask = doc.extract_image(xref).get('smask')
    if smask:
        pix = pymupdf.Pixmap(pix, pymupdf.Pixmap(doc, smask))
    if pix.n - pix.alpha > 3 or pix.colorspace and pix.colorspace.n > 3:
        pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
    im = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGBA')
    bg = Image.new('RGBA', im.size, 'white'); bg.alpha_composite(im); im = bg.convert('RGB')
    bb = im.convert('L').point(lambda v: 255 if v < 244 else 0).getbbox()
    if bb: im = im.crop(bb)
    if max(im.size) < max_side:
        s = max_side / max(im.size); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    side = int(max(im.size) * 1.08)
    sq = Image.new('RGB', (side, side), 'white'); sq.paste(im, ((side - im.width) // 2, (side - im.height) // 2))
    sq.thumbnail((max_side, max_side), Image.LANCZOS)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    sq.save(path, 'WEBP', quality=88, method=6)

PRODUCTS, IDS = [], set()

def hd_photo(page, rect, xref, path, face_path=None):
    src = hd.source(doc, page, rect, xref)
    if src is None:          # no embedded image → high-zoom render of the text-free page
        pg = textless(page)
        r = pymupdf.Rect(rect)
        pix = pg.get_pixmap(matrix=pymupdf.Matrix(4, 4), clip=r, alpha=False)
        src = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGB')
        print('  render-fallback', page, path.split('/')[-1], flush=True)
    hd.save_photo(hd.enhance(src), path, face_path)
    print('  ok', path.split('/products/')[-1], src.size, flush=True)


def add(cat, name, rect=None, page=None, xref=None, diagram=None, alt=None, **kw):
    base = slug(kw.pop('id_hint', None) or name)
    pid, n = base, 2
    while pid in IDS:
        pid = f'{base}-{n}'; n += 1
    IDS.add(pid)
    rel = f'/images/products/{cat}/{pid}.webp'
    face = f'/images/products/{cat}/{pid}-face.webp'
    hd_photo(page, rect, xref, OUT + rel, OUT + face)
    prod = dict(id=pid, name=name, category=cat, image=rel, face=face, sourcePage=page, **kw)
    if diagram:
        drel = f'/images/products/{cat}/{pid}-diagram.webp'
        render(page, diagram, OUT + drel, pad=10, keep_text=True)
        prod['diagram'] = drel
    if alt:
        arel = f'/images/products/{cat}/{pid}-alt.webp'
        hd_photo(page, alt, None, OUT + arel)
        prod['gallery'] = [arel]
    PRODUCTS.append({k: v for k, v in prod.items() if v not in (None, '', [])})
    return prod

# ------------------------------------------------ detail layout (heading + text + photo)
def detail(p, cat, col_x, headings, group=None, extra=None, col_split=300, **common):
    """headings: list of (heading_text_startswith, column 0/1). Text below heading → size + description."""
    L = lines(p)
    heads = []
    for h, col in headings:
        cand = [l for l in L if l['t'].startswith(h) and 11 <= l['sz'] <= 14 and ((l['x0'] < col_split) == (col == 0))]
        cand.sort(key=lambda l: l['y0'])
        used = {id(x[1]) for x in heads}
        c = next(l for l in cand if id(l) not in used)
        heads.append((h, c, col))
    for i, (h, hl, col) in enumerate(heads):
        same = sorted([x[1]['y0'] for x in heads if x[2] == col and x[1]['y0'] > hl['y0']])
        y_end = same[0] if same else hl['y0'] + 140
        in_col = lambda l: ((l['x0'] < col_split) == (col == 0)) and l['x0'] < hl['x0'] + 260
        block = [l for l in L if in_col(l) and hl['y0'] - 4 <= l['y0'] < y_end - 2 and l is not hl]
        sub = [l for l in block if abs(l['y0'] - hl['y0']) < 6 and l['x0'] > hl['x0'] and 8.5 <= l['sz'] <= 10.5]
        rest = [l for l in block if l not in sub and l['y0'] > hl['y0'] + 6 and 7.5 <= l['sz'] <= 8.5]
        sizes = [l['t'] for l in rest if l['bold'] and re.search(r'\d', l['t'])]
        tagline = [l['t'] for l in rest if l['bold'] and not re.search(r'\d', l['t'])]
        desc = clean(' '.join(l['t'] for l in rest if not l['bold']))
        name = clean(hl['t'].rstrip(' -'))
        variant = clean(sub[0]['t']) if sub else None
        # photo: images in this column whose centre is within this heading's band
        band = [im for im in imgs(p) if ((im['x0'] < col_split) == (col == 0) or col_split > 600 or True)
                and im['x0'] > hl['x0'] + 120 and (im['x0'] < col_split) == (col == 0)
                and hl['y0'] - 22 <= (im['y0'] + im['y1']) / 2 <= y_end + 4]
        band.sort(key=lambda im: im['x0'])
        photo = band[0] if band else None
        diag = band[1] if len(band) > 1 else None
        ex = (extra or {}).get(h, {})
        size_txt = ' '.join(sizes)
        size_list = [clean(s) for s in re.split(r'\s*\|\s*', size_txt) if clean(s)] if size_txt else []
        add(cat, ex.pop('name', name + (f' {variant}' if variant and ex.pop('variant_in_name', False) else '')),
            rect=ex.pop('rect', None) or (photo['x0'], photo['y0'], photo['x1'], photo['y1']), page=p,
            xref=photo['xref'] if diag else None,  # special-shape pages: take the embedded photo so dimension ticks stay out
            diagram=ex.pop('diagram', None) or ((diag['x0'], diag['y0'], diag['x1'], diag['y1']) if diag else None),
            group=group, availableIn=variant if variant and '/' in variant else None,
            rating=variant if variant and 'THICKSET' in variant else None,
            sizes=size_list, tagline=tagline[0] if tagline else None, description=desc, **{**common, **ex})

# ------------------------------------------------ grid layout (photo with caption under it)
def grid(p, cat, region, group, name_fn=None, size_lines=False, desc_lines=False, max_gap=4.5, **common):
    x0r, y0r, x1r, y1r = region
    L = [l for l in lines(p) if x0r <= l['cx'] <= x1r and y0r <= l['y0'] <= y1r and l['sz'] <= 10.5]
    I = [im for im in imgs(p) if x0r - 5 <= (im['x0'] + im['x1']) / 2 <= x1r + 5 and y0r - 120 <= im['y1'] <= y1r]
    heads = []
    for l in L:
        hits = [im for im in I if im['x0'] - 12 <= l['cx'] <= im['x1'] + 12 and im['y1'] - 12 <= l['y0'] <= im['y1'] + 14]
        if hits:
            im = min(hits, key=lambda im: abs(l['y0'] - im['y1']))
            heads.append([l, im])
    # drop a head if another head sits directly above it in the same column (it is a 2nd caption line)
    heads = [h for h in heads if not any(o is not h and abs(o[0]['cx'] - h[0]['cx']) < 22 and o[0]['y0'] < h[0]['y0'] and -4 < h[0]['y0'] - o[0]['y1'] < max_gap + 3 for o in heads)]
    out = []
    for l, im in heads:
        cap = [l]
        while True:
            nxt = [m for m in L if m not in cap and abs(m['cx'] - cap[-1]['cx']) < 26 and m['y0'] > cap[-1]['y0'] + 1 and -4 <= m['y0'] - cap[-1]['y1'] < max_gap]
            if not nxt: break
            cap.append(min(nxt, key=lambda m: m['y0']))
        sibs = sorted([h for h in heads if h[1] is im], key=lambda h: h[0]['cx'])
        if len(sibs) > 1:
            k = [h[0] for h in sibs].index(l)
            left = im['x0'] if k == 0 else (sibs[k - 1][0]['cx'] + l['cx']) / 2
            right = im['x1'] if k == len(sibs) - 1 else (sibs[k + 1][0]['cx'] + l['cx']) / 2
            rect = (left, im['y0'], right, im['y1'])
        else:
            rect = (im['x0'], im['y0'], im['x1'], im['y1'])
        out.append((rect, [c['t'] for c in cap]))
    out.sort(key=lambda o: (round(o[0][1] / 25), o[0][0]))
    for rect, cap in out:
        cap = [c.lstrip('*').strip() for c in cap]
        if name_fn: name, extra = name_fn(cap)
        else:
            if size_lines:
                name = cap[0]; extra = dict(sizes=[clean(' '.join(cap[1:]).replace('(', '| ').replace(')', ''))]) if len(cap) > 1 else {}
                if extra.get('sizes'): extra['sizes'] = [s.strip() for s in extra['sizes'][0].split('|') if s.strip()]
            elif desc_lines:
                name = cap[0]; extra = dict(description=clean(' '.join(cap[1:])))
            else:
                name = ' '.join(cap); extra = {}
        add(cat, name, rect=rect, page=p, group=group, **{**common, **extra})
    return len(out)

# ============================================================== 1. 3" THINLINE
TH = dict(options=['Energy Saving', 'Solar Reflective', 'Self Cleaning', 'Frosted Block'], fireRating='45 min (UL-9 / NFPA 257)')
detail(6, 'thinline', None, [('Nubio', 0), ('Nubio Bronze', 0), ('Diamond', 0), ('Aktis', 1), ('Ice', 1), ('Clarity', 1), ('Alpha', 1)],
       group='3" Thinline® Patterns', **TH)
# 'Nubio' startswith also matches 'Nubio Bronze' – detail() takes the first unused match top-down, so order matters (handled above)

# ============================================================== 2. 4" PREMIERE + SHAPES
PR = dict(options=['Energy Saving', 'Solar Reflective', 'Self Cleaning', 'Frosted Block'], fireRating='45 min (UL-9 / NFPA 257)')
detail(8, 'premiere', None, [('Nubio', 0), ('Clarity', 0), ('Cortina', 0), ('Cross Ribbed', 0), ('Light Diffusing', 0), ('Tartan', 0),
       ('ARGUS® Parallel', 0), ('Arctic', 1), ('Alpha', 1), ('ICESCAPES', 1), ('Cross Large', 1), ('ARGUS', 1)],
       group='4" Premiere™ Patterns', **PR)
detail(9, 'premiere', None, [('Allbend', 0), ('90º Radius', 0), ('EndBlock', 0), ('Double-End', 0), ('90º Sharp', 0), ('Tridron', 0), ('Radial', 0)],
       group='Special Shapes & Finishing Units', col_split=9999)

# ============================================================== 3. HIGH PERFORMANCE
detail(11, 'high-performance', None, [('Nubio', 0), ('Spray', 0), ('Clarity', 0), ('Nubio', 1), ('Clarity', 1), ('Endura', 1)],
       group='THICKSET® Products', extra={}, )
# names: append rating to name for THICKSET
for pr in PRODUCTS:
    if pr['category'] == 'high-performance' and pr.get('rating'):
        pr['name'] = f"{pr['name']} – {pr['rating']}"
        pr['fireRating'] = '60 min' if '60' in pr['rating'] else '90 min'
detail(12, 'high-performance', None, [('VISTABRIK', 0), ('VISTABRIK', 0), ('VISTABRIK', 1), ('VISTABRIK', 1)],
       group='VISTABRIK® Solid Glass Block', fireRating='45, 60 & 90 min')
for pr in PRODUCTS:
    if pr['category'] == 'high-performance' and pr['name'] == 'VISTABRIK®':
        s = pr['sizes'][0]
        pr['name'] = 'VISTABRIK® ' + s.replace(' Stippled Pattern', '') + (' Stippled' if 'Stippled' in s else '')

# ============================================================== 4. SOLID GLASS BRICK (Vetropieno)
P14 = {i['xref']: i for i in imgs(14)}
def vp_img(x, y):
    return min(imgs(14), key=lambda i: abs((i['x0'] + i['x1']) / 2 - x) + abs((i['y0'] + i['y1']) / 2 - y))
RETT = dict(sizes=['4.60” x 2.125” x 9.45”'], fireRating='90 min',
            description='Provides a 90-minute fire rating. 100% solid glass bricks in clear and 3 designer colors. Glass bricks deliver a unique visual and light transparency unlike those of standard hollow brick.')
QUAD = dict(sizes=['4.625” x 2.125” x 4.725”'], fireRating='90 min',
            description='Provides a 90-minute fire rating. 100% solid glass block in clear and 3 designer colors. Can be used in conjunction with Vetropieno™ Rettangolare to create running bond pattern.')
for color, (x, y) in {'Neutro': (191, 231), 'Blue': (262, 232), 'Nordica': (194, 290), 'Siena': (264, 288)}.items():
    im = vp_img(x, y); add('solid-glass-brick', f'Vetropieno™ Rettangolare – {color}', page=14, xref=im['xref'], group='Vetropieno™ Rettangolare', color=color, **RETT)
for color, (x, y) in {'Neutro': (192, 358), 'Blue': (267, 356), 'Nordica': (194, 414), 'Siena': (269, 412)}.items():
    im = vp_img(x, y); add('solid-glass-brick', f'Vetropieno™ Quadrato – {color}', page=14, xref=im['xref'], group='Vetropieno™ Quadrato', color=color, **QUAD)
im = vp_img(550, 238)
add('solid-glass-brick', 'Vetropieno Americano™ Rettangolare – Clear', page=14, xref=im['xref'], group='Vetropieno Americano™', color='Clear', fireRating='90 min',
    sizes=['3.625” x 2.25” x 7.625”'], description='Provides a 90-minute fire rating. 100% solid glass bricks in clear. Glass bricks deliver a unique visual and light transparency unlike those of standard hollow brick. (Sized to correlate with modular US brick sizes.)')
im = vp_img(551, 344)
add('solid-glass-brick', 'Vetropieno Americano™ Quadrato – Clear', page=14, xref=im['xref'], group='Vetropieno Americano™', color='Clear', fireRating='90 min',
    sizes=['3.625” x 2.25” x 3.75”'], description='Provides a 90-minute fire rating. 100% solid glass block in clear. Can be used in conjunction with Vetropieno Americano™ Rettangolare to create running bond pattern.')

# ============================================================== 5. BASIC LINE
BL_OPT = ['Energy Saving', 'Solar Reflective', 'Self Cleaning', 'Frosted Block']
grid(37, 'basic-line', (0, 200, 612, 600), 'Clear Glass', sizes=['19cm x 19cm x 8cm', '7.5” x 7.5” x 3”'], options=BL_OPT,
     name_fn=lambda c: (' '.join(c), {}))
grid(37, 'basic-line', (0, 600, 612, 720), 'Half Blocks', sizes=['19cm x 9cm x 8cm', '7.5” x 3.5” x 3”'], options=BL_OPT,
     name_fn=lambda c: (' '.join(c) + ' Half Block', {}))
def more_sizes(c):
    metric = c[1] if len(c) > 1 else ''
    imperial = (c[2] if len(c) > 2 else '').strip('()')
    return f"{c[0]} {metric.replace('cm x ', '×').replace('cm', 'cm')}", dict(sizes=[s for s in (metric, imperial) if s])
grid(38, 'basic-line', (0, 150, 612, 400), 'More Shapes & Sizes', name_fn=more_sizes, max_gap=5)
detail(39, 'basic-line', None, [('Allbend', 0), ('90º Radius', 0), ('Linear End', 0), ('Double-End', 0), ('90º Sharp', 0)],
       group='Special Shapes & Finishing Units', col_split=9999)
grid(39, 'basic-line', (280, 600, 612, 760), 'Janus Collection', desc_lines=True, max_gap=5,
     sizes=['19cm x 19cm x 8cm', '7.5” x 7.5” x 3”'],
     name_fn=lambda c: ('Janus ' + c[0], dict(description=clean(' '.join(c[1:])) + '. A clear glass block with 2 different patterns, one on each face, creating 2 distinct light distributions and high levels of privacy.')))
SOFT = dict(sizes=['19cm x 19cm x 8cm', '7.5” x 7.5” x 3”'], description='A gentle soft color in the ‘wave pattern’. Can stand alone or be mixed with the standard wave pattern to add touches of color. Excellent for interior and exterior applications.')
grid(41, 'basic-line', (0, 185, 612, 285), 'Soft Shades (colored glass)', name_fn=lambda c: (f'Soft Shades {c[0]}', dict(color=c[0])), **SOFT)
grid(41, 'basic-line', (0, 330, 290, 420), 'Color Finishing Units', name_fn=lambda c: (f'Linear End – {c[0]}', dict(color=c[0])),
     sizes=['19cm x 19cm x 8cm', '7.5” x 7.5” x 3”'], description='Soft Shades colored Linear End finishing unit — rounded finishing block for vertical and horizontal applications of panels, walls and dividers.')
grid(41, 'basic-line', (300, 330, 612, 420), 'Color Finishing Units', name_fn=lambda c: (f'Double-End™ – {c[0]}', dict(color=c[0])),
     sizes=['19cm x 19cm x 8cm', '7.5” x 7.5” x 3”'], description='Soft Shades colored Double-End™ block — curved block to transition End blocks in horizontal and vertical applications, or for step-down designs.')
BRILLY = dict(sizes=['19cm x 19cm x 8cm', '7.5” x 7.5” x 3”'], interiorOnly=True,
              description='Bold injected color from the Brilly range. Make a strong color statement or mix with the standard wave pattern for a hint of the dramatic. Recommended for interior applications only.')
grid(41, 'basic-line', (0, 520, 340, 760), 'Brilly (injected color)', name_fn=lambda c: (f"Brilly {' '.join(c)}", dict(color=' '.join(c))), max_gap=5, **BRILLY)

# ============================================================== 6. DESIGN LINE (Pegasus)
DL_OPT = ['Energy Saving', 'Solar Reflective', 'Self Cleaning', 'Frosted Block']
PEG = 'Pegasus is a new generation of glass block with the latest ‘winged’ design technology, reducing the spacing between blocks for a more uninterrupted glass surface without highly visible mortar joints. For interior and exterior applications.'
grid(43, 'design-line', (250, 200, 612, 410), 'Pegasus Q19', name_fn=lambda c: ('Pegasus Q19 ' + ' '.join(c), dict(color=c[0])),
     sizes=['19cm x 19cm x 8cm', '7.5” x 7.5” x 3”'], description=PEG, options=DL_OPT)
grid(43, 'design-line', (250, 420, 612, 530), 'Pegasus R09', name_fn=lambda c: ('Pegasus R09 ' + ' '.join(c), dict(color=c[0])),
     sizes=['19cm x 9cm x 8cm', '7.5” x 3.5” x 3”'], description='Half the size of the Q19, the Pegasus R09 can stand on its own or be used with the Pegasus Q19 in custom designs while keeping the look of modularity. For interior and exterior applications.', options=DL_OPT)
detail(44, 'design-line', None, [('Terminal Lineare', 0), ('Terminal Curvo', 0), ('90˚ Sharp', 0), ('Angulare', 0)],
       group='Pegasus Special Shapes & Finishing Units', col_split=9999,
       extra={'Angulare': dict(name='Angolare Corner')})
MET = 'Pegasus ‘winged’ design with a metalized finish on the perimeter edge. The mirrored edge adds sparkle while keeping a near-continuous glass wall effect. For interior and exterior applications.'
grid(46, 'design-line', (230, 150, 612, 345), 'Pegasus Q19 Metalized', name_fn=lambda c: ('Pegasus Q19 Metalized ' + ' '.join(c), dict(color=c[0])),
     sizes=['19cm x 19cm x 8cm', '7.5” x 7.5” x 3”'], description=MET)
grid(46, 'design-line', (230, 360, 612, 460), 'Pegasus R09 Metalized', name_fn=lambda c: ('Pegasus R09 Metalized ' + ' '.join(c), dict(color=c[0])),
     sizes=['19cm x 9cm x 8cm', '7.5” x 3.5” x 3”'], description='Half-block for the Pegasus Q19 with the same ‘winged’ design and metalized finish. Available in clear and soft colors for interior and exterior applications.')
detail(47, 'design-line', None, [('Terminal Lineare', 0), ('Terminal Curvo', 0), ('90˚ Sharp', 0), ('Angolare', 0)],
       group='Pegasus Metalized Special Shapes', col_split=9999,
       extra={'Terminal Lineare': dict(name='Terminal Lineare – Metalized'), 'Terminal Curvo': dict(name='Terminal Curvo – Metalized'),
              'Angolare': dict(name='Angolare Corner – Metalized')})
NEWC = 'Vibrant injected color, wave pattern glass and metalized edges — the New Color Collection defines interior spaces with bold tones and light effects. Interior use only. Special order / limited availability.'
grid(48, 'design-line', (0, 180, 612, 470), 'Pegasus Q19 – New Color Collection', name_fn=lambda c: ('Pegasus Q19 ' + ' '.join(c), dict(color=' '.join(c))),
     sizes=['19cm x 19cm x 8cm', '7.5” x 7.5” x 3”'], description=NEWC, interiorOnly=True)
MEN = 'Mendini Collection: ‘Pegasus’ winged smooth-pattern glass block injected with vibrant color and finished with a metalized mirror coating along the sides for dramatic sparkle. Interior use only. Special order / limited availability.'
grid(49, 'design-line', (0, 185, 612, 470), 'Pegasus Q19 – Mendini Collection', name_fn=lambda c: ('Pegasus Mendini ' + ' '.join(c), dict(color=' '.join(c))),
     sizes=['19cm x 19cm x 8cm', '7.5” x 7.5” x 3”'], description=MEN, interiorOnly=True)

# ============================================================== 7. DORIC
DOR = 'Inspired by the ancient Greek columns of the same name, Doric unites classic and modern styles. Ideal for dramatic linear patterns and optical illusions — vertical compositions give a uniform column effect, horizontal ones add texture and visual interest.'
row1 = {n: r for r, n in [((337, 312, 388, 370), 'Metalized'), ((419, 311, 473, 368), 'Frosted'), ((505, 311, 558, 369), 'Transparent')]}
row2 = {n: r for r, n in [((328, 439, 388, 496), 'Metalized'), ((421, 436, 475, 498), 'Frosted'), ((501, 433, 565, 501), 'Transparent')]}
row3 = {n: r for r, n in [((333, 554, 394, 626), 'Metalized'), ((417, 551, 479, 625), 'Frosted'), ((499, 552, 563, 626), 'Transparent')]}
for fin in ['Metalized', 'Frosted', 'Transparent']:
    add('doric', f'Doric Q19 – {fin}', rect=row2[fin], alt=row1[fin], page=50, group='Doric Q19', finish=fin,
        sizes=['19cm x 19cm x 8cm', '7.5” x 7.5” x 3”'], description=DOR, note='New Q19 Doric spacer available for silicone installation.')
for fin in ['Metalized', 'Frosted', 'Transparent']:
    add('doric', f'Doric Q30 – {fin}', rect=row3[fin], page=50, group='Doric Q30', finish=fin,
        sizes=['30cm x 30cm x 8cm', '11.75” x 11.75” x 3”'], description=DOR)

# ============================================================== 8. MYMINIGLASS
MM = dict(sizes=['6” x 6” x 3”'])
grid(54, 'myminiglass', (0, 300, 612, 400), 'Classic Type', name_fn=lambda c: (f'MYMINIGLASS™ Classic {c[0]}', dict(color=c[0])),
     description='Add light and privacy for a timeless look. The Arctic pattern of the Classic Type provides a satin effect to enhance privacy, maximize light, and achieve soft, diffused color.', **MM)
detail(54, 'myminiglass', None, [('Linear End', 0), ('Curved End', 0), ('90º Corner', 0)], group='Special Shapes & Finishing Units', col_split=9999,
       sizes_default=None, note='Available only in Classic Type (Blueberry, Mint, Licorice, Cherry, Apricot, Vanilla & Arctic)',
       extra={'90º Corner': dict(name='90º Corner – MYMINIGLASS™')})
for pr in PRODUCTS:
    if pr['category'] == 'myminiglass' and pr['group'] == 'Special Shapes & Finishing Units':
        pr['sizes'] = ['6” x 6” x 3”']
types = [
    (55, (0, 160, 300, 240), 'Very Natural Type', 'Complement neutral interiors with earthy colors and undulated glass reminiscent of ocean waves. Ideal for rooms that lack light. Interior use only | Special order.'),
    (55, (300, 360, 612, 440), 'Sophisticated Type', 'Frosted glass accents in jewel tones surrounded by a cool touch of blue — elegant and classy, adding spectacular color and jewel-like texture. Interior use only | Special order.'),
    (55, (0, 585, 300, 665), 'Romantic Type', 'Unleash your inner pop-chic! Bright color that brings energy and action to a dull room. Interior use only | Special order.'),
    (56, (300, 180, 612, 265), 'Futuristic Type', 'Modern and minimalist — sleek colors with metallic-finished bands for a contemporary look. Interior use only | Special order.'),
    (56, (0, 380, 310, 460), 'Daredevil Type', 'Dare to be different. A lavish statement in vibrant colors — use in place of expensive artwork or to accent your existing artwork. Interior use only | Special order.'),
    (56, (300, 600, 612, 680), 'Vegan Type', 'Interiors that reflect your lifestyle, with 100% recyclable glass accents. Interior use only | Special order.'),
]
for p, reg, t, desc in types:
    short = t.replace(' Type', '')
    grid(p, 'myminiglass', reg, t, name_fn=lambda c, s=short: (f'MYMINIGLASS™ {s} {c[0]}', dict(color=c[0])), description=desc, interiorOnly=True, **MM)

# ============================================================== 9. PAVERS & ORBIS
def paver(c):
    size = next((x for x in c if re.search(r'\d+cm', x)), None)
    nm = ' '.join(x for x in c if x != size)
    return nm, (dict(sizes=[size]) if size else {})
grid(58, 'pavers-orbis', (0, 80, 612, 540), 'Horizontal Pavers', name_fn=paver, max_gap=5,
     description='Paver block designed for durability and high traffic while still delivering the passage of light. Engineered for flooring, walkways and other structures where maximum strength is required. Tested to EU standards.')
grid(58, 'pavers-orbis', (150, 540, 612, 740), 'Orbis', name_fn=paver, max_gap=5,
     description='Orbis is a unique option for both horizontal and vertical applications — maximum strength with a flair for design. Metric sizes.')
grid(59, 'pavers-orbis', (0, 90, 612, 310), 'Fire Resistant Pavers', name_fn=paver, max_gap=5,
     description='Glass block for horizontal applications that demand high levels of fire protection, tested to EU fire-rated standards. Metric sizes.')
for pr in PRODUCTS:
    if pr['category'] == 'pavers-orbis' and pr['group'] == 'Fire Resistant Pavers':
        m = re.search(r'(\d+)F', pr['name']); pr['fireRating'] = f'{m.group(1)} min' if m else None
        pr['sizes'] = ['19cm x 19cm x 8cm'] if '1919/8' in pr['name'] else ['19cm x 19cm x 16cm']
grid(59, 'pavers-orbis', (240, 600, 612, 740), 'Historical Pavers', name_fn=lambda c: (f'Historical Paver {c[0]}', dict(sizes=[c[0]])),
     description='Paver specifically designed for the replacement and/or repair of historical sidewalks and vault lights. Metric sizes.')

# ============================================================== 10. LIGHTWISE ARCHITECTURAL SYSTEMS
LW = [
    ('Hurricane-Resistant Glass Block Windows', 75, (64, 33, 281, 253), 'Prefabricated glass block windows framed by a 2-piece aluminum channel that protect buildings and occupants from hurricane winds and flying debris.',
     ['Miami/Dade NOA 20-1110.06', 'Florida FL17313', 'Up to 100 PSF design pressure', 'Large missile impact tested'], ['Nubio THICKSET® 90', 'Clarity THICKSET® 90', 'Endura THICKSET® 90'],
     ['6’ x 6’ = 68 PSF', '4’ x 8’ = 80 PSF', '4’ x 4’ = 100 PSF']),
    ('Tornado-Resistant Glass Block Windows', 77, (50, 27, 266, 224), 'Laminated VISTABRIK® solid glass block in a steel frame and grid — resists wind speeds of 250 MPH for safe rooms, shelters, schools and government facilities.',
     ['FEMA 361 & FEMA 320', 'ICC 500-2008', '+309 / -413 psf air pressure', '250 MPH wind'], ['Laminated VISTABRIK® Clear', 'Laminated VISTABRIK® Stippled'], []),
    ('Blast-Resistant Glass Block Panels', 79, (56, 25, 283, 222), 'Glass block panels that let in light while protecting occupants from blast — for military facilities, airports, government offices, embassies and courthouses.',
     ['ASTM F 1642', 'GSA-TS01-2003', 'DOD UFC 04-010-01'], ['Nubio THICKSET® 90', 'Clarity THICKSET® 90', 'Endura THICKSET® 90'], []),
    ('Security & Detention Windows', 81, (88, 30, 296, 239), 'VISTABRIK® solid glass block in steel frames and grids for prisons, detention centers, correctional facilities, jails and police departments.',
     ['UL-752 Levels 1–6 (laminated)', 'ASTM F1233-08'], ['VISTABRIK® 4” x 8” x 3”', 'VISTABRIK® 6” x 8” x 3”', 'VISTABRIK® 8” x 8” x 3”', 'VISTABRIK® 8” x 8” x 3” Stippled'], []),
]
for name, p, rect, desc, certs, pats, press in LW:
    add('lightwise-systems', name, rect=rect, page=p, group='LightWise® Architectural Systems', description=desc, certifications=certs,
        patterns=pats, designPressure=press or None)
P70 = [
    ('Commercial Glass Block Panels', (27, 596, 197, 756), 'Prefabricated commercial glass block panels designed to be set in a 2-piece aluminum framing system. Numerous pattern options from the Imperial Line let you select various levels of light transmission and privacy.'),
    ('Solar Wall Tubes', (222, 623, 390, 740), 'Solar Wall Tubes are perfect for commercial buildings with multi-width walls where daylighting, light transmission and overall well-being of occupants is important. Available in 8” and 16” modules in varying depths.'),
    ('Horizontal Precast Concrete Panels', (411, 627, 579, 736), 'Horizontal concrete & glass paver panels allow light to be shared between levels of a building. Light travels down through the floor by day to lighten the space below and glows from underfoot by night.'),
]
P70_XREF = {'Commercial Glass Block Panels': 21866, 'Solar Wall Tubes': 4596, 'Horizontal Precast Concrete Panels': 4597}  # photo, not the tinted box behind it
for name, rect, desc in P70:
    add('lightwise-systems', name, rect=rect, page=70, xref=P70_XREF[name], group='LightWise® Architectural Systems', description=desc)

# ============================================================== 11. PRE-ASSEMBLED WINDOWS
grid(83, 'pre-assembled', (0, 630, 320, 720), 'Block Patterns', name_fn=lambda c: (f'LightWise® Residential Window – {c[0]}', dict(pattern=c[0])),
     sizes=['3” Thinline® glass block'], description='Seves LightWise® Residential Series pre-assembled window — full 3” thick real glass block in a powder-coated, thermally enhanced aluminum frame with two-color frames standard. Completely factory assembled, weather sealed and installed like any other window with integrated nailing fins.',
     frameColors=['Brick Red', 'Almond', 'Bronze', 'Tan', 'Hartford Green', 'Stone Gray', 'White', 'Black'])

# ============================================================== 12. DECOBLOC
grid(84, 'decobloc', (40, 480, 580, 520), 'Crafting Blocks', max_gap=6,
     name_fn=lambda c: (f"DECOBLOC™ {c[0]} {c[1].replace(' ', '') if len(c) > 1 else ''}".strip(), dict(sizes=[clean(c[1])] if len(c) > 1 else [], pattern=c[0])),
     description='The original glass block for crafting — a blank canvas for holiday decor, centerpieces, terrarium plant-holders and gifts. Clearview offers complete visibility; the traditional Wave pattern offers more light diffusion and lower visibility.')

# ---------------------------------------------------------------- name fixes
for pr in PRODUCTS:
    n = pr['name']
    if pr['category'] == 'design-line' and n == 'Pegasus R09 Wave': n = 'Pegasus R09 Blue Wave'; pr['color'] = 'Blue'
    if pr['category'] == 'premiere' and n == 'Radial': n = 'Radial – Tartan™'
    if pr['category'] == 'premiere' and pr['group'].startswith('Special') and pr.get('availableIn') is None and 'Radial' in n: pr['availableIn'] = 'Tartan™'
    if pr['category'] == 'pavers-orbis' and pr['group'] == 'Horizontal Pavers' and pr.get('sizes'):
        n = f"{n} {pr['sizes'][0].replace('cm x ', '×')}"
    if pr['category'] == 'decobloc':
        sz = pr['sizes'][0].replace(' ', '').replace('X', ' x ').replace('"', '”')
        pr['sizes'] = [sz]; n = f"DECOBLOC™ {pr['pattern']} {sz}"
    n = n.replace('”x', '” x').replace('  ', ' ').replace(' - ', ' – ')
    pr['name'] = n
    pr['slug'] = pr['id']

# ---------------------------------------------------------------- tidy + write
for pr in PRODUCTS:
    pr.pop('sizes_default', None)
    if pr.get('sizes'):
        pr['sizes'] = [clean(s.replace('”x', '” x ').replace('x ', 'x ').replace('  ', ' ')) for s in pr['sizes']]
json.dump(PRODUCTS, open(os.path.join(OUT, 'catalog.json'), 'w'), indent=1, ensure_ascii=False)
from collections import Counter
print(Counter(p['category'] for p in PRODUCTS))
print('TOTAL', len(PRODUCTS))
