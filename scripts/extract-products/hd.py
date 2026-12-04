"""
HD product photos: take the ORIGINAL embedded pixels from the PDF (not a page render),
crop the block, super-resolve 4x with Real-ESRGAN, then trim / square / save.
Also writes a front-face texture for the 3D visualizer.
"""
import io, os
import pymupdf
from PIL import Image, ImageFilter
from esrgan import upscale

TARGET = 720       # final square size of product photos
FACE = 512         # visualizer face texture size
_native_cache = {}

def _native(doc, xref, flip):
    key = (xref, flip)
    if key in _native_cache: return _native_cache[key]
    pix = pymupdf.Pixmap(doc, xref)
    sm = doc.extract_image(xref).get('smask')
    if sm: pix = pymupdf.Pixmap(pix, pymupdf.Pixmap(doc, sm))
    if pix.colorspace and pix.colorspace.n > 3: pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
    im = Image.open(io.BytesIO(pix.tobytes('png'))).convert('RGBA')
    bg = Image.new('RGBA', im.size, 'white'); bg.alpha_composite(im); im = bg.convert('RGB')
    if flip: im = im.transpose(Image.FLIP_LEFT_RIGHT)
    _native_cache[key] = im
    return im

def _infos(doc, p):
    return [i for i in doc[p - 1].get_image_info(xrefs=True) if i['xref']]

def source(doc, p, rect=None, xref=None):
    """Return the native-resolution crop of the block (PIL) or None."""
    infos = _infos(doc, p)
    info = None
    if xref:
        info = next((i for i in infos if i['xref'] == xref), None)
    if info is None and rect:
        R = pymupdf.Rect(rect)
        best, score = None, 0
        for i in infos:
            B = pymupdf.Rect(i['bbox'])
            if B.width > 430 or B.height > 300: continue      # skip big page photos
            inter = (B & R)
            s = inter.get_area() / max(R.get_area(), 1)
            if s > score: best, score = i, s
        info = best if score > 0.55 else None
    if info is None: return None
    a = info['transform'][0]
    im = _native(doc, info['xref'], a < 0)
    if not rect: return im
    B = pymupdf.Rect(info['bbox']); R = pymupdf.Rect(rect) & B
    W, H = im.size
    box = (round((R.x0 - B.x0) / B.width * W), round((R.y0 - B.y0) / B.height * H),
           round((R.x1 - B.x0) / B.width * W), round((R.y1 - B.y0) / B.height * H))
    if box[2] - box[0] < 8 or box[3] - box[1] < 8: return None
    return im.crop(box)

def _trim(im, thr=242, m=0.05):
    g = im.convert('L').point(lambda v: 255 if v < thr else 0)
    bb = g.getbbox()
    if not bb: return im
    mx, my = int(im.width * m * 0.5), int(im.height * m * 0.5)
    return im.crop((max(0, bb[0] - mx), max(0, bb[1] - my), min(im.width, bb[2] + mx), min(im.height, bb[3] + my)))

def enhance(im):
    """4x Real-ESRGAN on a white-padded copy (padding avoids edge artifacts)."""
    pad = 12
    canvas = Image.new('RGB', (im.width + pad * 2, im.height + pad * 2), 'white')
    canvas.paste(im, (pad, pad))
    if max(im.size) >= 900:   # already big enough
        up = canvas.resize((canvas.width * 2, canvas.height * 2), Image.LANCZOS); k = 2
    else:
        up = upscale(canvas); k = 4
    return up.crop((pad * k, pad * k, up.width - pad * k, up.height - pad * k))

def save_photo(im, path, face_path=None):
    im = _trim(im)
    # square on white, block fills ~88%
    side = int(max(im.size) / 0.88)
    sq = Image.new('RGB', (side, side), 'white')
    sq.paste(im, ((side - im.width) // 2, (side - im.height) // 2))
    sq = sq.resize((TARGET, TARGET), Image.LANCZOS)
    sq = sq.filter(ImageFilter.UnsharpMask(radius=1.2, percent=40, threshold=2))
    os.makedirs(os.path.dirname(path), exist_ok=True)
    sq.save(path, 'WEBP', quality=90, method=6)
    if face_path:
        # front face of the block for the 3D wall: centre crop of the trimmed photo
        s = int(min(im.size) * 0.9)
        cx, cy = im.width // 2, im.height // 2
        face = im.crop((cx - s // 2, cy - s // 2, cx + s // 2, cy + s // 2)).resize((FACE, FACE), Image.LANCZOS)
        face.save(face_path, 'WEBP', quality=88, method=6)
