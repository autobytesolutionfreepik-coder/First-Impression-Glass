# Product extraction pipeline

Builds the 268-product catalog and all product images from the client's PDF
(*Seves North American Glass Block Design Guide, SGB-041*). Only needed if the PDF changes.

```bash
pip install pymupdf pillow numpy torch
# Real-ESRGAN x4plus weights next to esrgan.py (or set ESRGAN_WEIGHTS):
curl -L -o RealESRGAN_x4plus.pth https://github.com/xinntao/Real-ESRGAN/releases/download/v0.1.0/RealESRGAN_x4plus.pth
python3 build_catalog.py ./out path/to/SGB-041.pdf   # crops each block from the PDF's original pixels, 4x super-resolution
python3 reslug.py ./out                               # readable unique slugs
python3 enrich.py ./out path/to/SGB-041.pdf           # section descriptions, shape/Orbis/LightWise sizes, shape drawings
python3 vizdata.py ./out                              # 3D visualizer sizes / style / face texture per block
python3 gen_ts.py ./out/catalog.json ../../src/data/products/catalog.ts
cp -r ./out/images/products ../../public/images/
```

Files: `build_catalog.py` (layout parsing per PDF page), `hd.py` (native crop → Real-ESRGAN → trim/square → webp + face texture),
`esrgan.py` (CPU inference with PyTorch — ncnn's CPU kernels produced corrupted tiles), `enrich.py`, `vizdata.py`, `gen_ts.py`, `reslug.py`.
