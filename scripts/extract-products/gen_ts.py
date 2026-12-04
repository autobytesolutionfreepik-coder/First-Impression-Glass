"""catalog.json → src/data/products/catalog.ts (typed), with size strings tidied."""
import json, re, sys
src, dst = sys.argv[1], sys.argv[2]
P = json.load(open(src))
ORDER = ['id', 'slug', 'name', 'category', 'group', 'image', 'face', 'diagram', 'gallery', 'sizes', 'description', 'tagline', 'availableIn',
         'color', 'finish', 'pattern', 'fireRating', 'rating', 'interiorOnly', 'options', 'certifications', 'patterns', 'designPressure',
         'frameColors', 'note', 'viz', 'sourcePage']
def tidy_sizes(sz):
    out = []
    for s in sz:
        # split run-together US sizes like 6”x8”x3”6”x6”x3”
        parts = re.findall(r'\d+(?:\.\d+)?\s*”\s*x\s*\d+(?:\.\d+)?\s*”\s*x\s*\d+(?:\.\d+)?\s*”', s)
        if len(parts) > 1 and all(re.sub(r'\s', '', p) in re.sub(r'\s', '', s) for p in parts):
            out += [re.sub(r'\s*x\s*', ' x ', p.replace(' ', '')) for p in parts]
        else:
            out.append(re.sub(r'(\d)”x', r'\1” x ', s).replace('  ', ' ').strip())
    return list(dict.fromkeys(out))
rows = []
for p in P:
    if p.get('sizes'): p['sizes'] = tidy_sizes(p['sizes'])
    rows.append({k: p[k] for k in ORDER if k in p})
open(dst, 'w').write(
    "/**\n * AUTO-GENERATED from the client's Seves North American Glass Block Design Guide (SGB-041).\n"
    " * One entry per glass block — 268 products in 12 categories.\n"
    " * Photos: original PDF pixels, 4x Real-ESRGAN super-resolution → /public/images/products/<category>/<slug>.webp\n"
    " * `sourcePage` = page in the PDF. Re-generate with scripts/extract-products (see README there).\n */\n"
    "import type { Product } from './types';\n\nexport const products: Product[] = " + json.dumps(rows, indent=2, ensure_ascii=False) + ";\n")
print('wrote', len(rows), 'products →', dst)
