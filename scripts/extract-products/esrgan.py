"""Real-ESRGAN x4plus on CPU with PyTorch (deterministic; the ncnn CPU build gave corrupted tiles).
Weights: RealESRGAN_x4plus.pth from github.com/xinntao/Real-ESRGAN releases (v0.1.0).
Path via ESRGAN_WEIGHTS env var, default ./RealESRGAN_x4plus.pth next to this file."""
import os
import numpy as np
import torch
import torch.nn as nn
import torch.nn.functional as F
from PIL import Image

_W = os.environ.get('ESRGAN_WEIGHTS', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'RealESRGAN_x4plus.pth'))


class RDB(nn.Module):
    def __init__(self, nf=64, gc=32):
        super().__init__()
        self.conv1 = nn.Conv2d(nf, gc, 3, 1, 1)
        self.conv2 = nn.Conv2d(nf + gc, gc, 3, 1, 1)
        self.conv3 = nn.Conv2d(nf + 2 * gc, gc, 3, 1, 1)
        self.conv4 = nn.Conv2d(nf + 3 * gc, gc, 3, 1, 1)
        self.conv5 = nn.Conv2d(nf + 4 * gc, nf, 3, 1, 1)
        self.lrelu = nn.LeakyReLU(0.2, True)

    def forward(self, x):
        x1 = self.lrelu(self.conv1(x))
        x2 = self.lrelu(self.conv2(torch.cat((x, x1), 1)))
        x3 = self.lrelu(self.conv3(torch.cat((x, x1, x2), 1)))
        x4 = self.lrelu(self.conv4(torch.cat((x, x1, x2, x3), 1)))
        x5 = self.conv5(torch.cat((x, x1, x2, x3, x4), 1))
        return x5 * 0.2 + x


class RRDB(nn.Module):
    def __init__(self, nf=64, gc=32):
        super().__init__()
        self.rdb1, self.rdb2, self.rdb3 = RDB(nf, gc), RDB(nf, gc), RDB(nf, gc)

    def forward(self, x):
        return self.rdb3(self.rdb2(self.rdb1(x))) * 0.2 + x


class RRDBNet(nn.Module):
    def __init__(self, nb=23, nf=64, gc=32):
        super().__init__()
        self.conv_first = nn.Conv2d(3, nf, 3, 1, 1)
        self.body = nn.Sequential(*[RRDB(nf, gc) for _ in range(nb)])
        self.conv_body = nn.Conv2d(nf, nf, 3, 1, 1)
        self.conv_up1 = nn.Conv2d(nf, nf, 3, 1, 1)
        self.conv_up2 = nn.Conv2d(nf, nf, 3, 1, 1)
        self.conv_hr = nn.Conv2d(nf, nf, 3, 1, 1)
        self.conv_last = nn.Conv2d(nf, 3, 3, 1, 1)
        self.lrelu = nn.LeakyReLU(0.2, True)

    def forward(self, x):
        feat = self.conv_first(x)
        feat = feat + self.conv_body(self.body(feat))
        feat = self.lrelu(self.conv_up1(F.interpolate(feat, scale_factor=2, mode='nearest')))
        feat = self.lrelu(self.conv_up2(F.interpolate(feat, scale_factor=2, mode='nearest')))
        return self.conv_last(self.lrelu(self.conv_hr(feat)))


_net = None


def _get():
    global _net
    if _net is None:
        sd = torch.load(_W, map_location='cpu', weights_only=True)
        sd = sd.get('params_ema', sd.get('params', sd))
        _net = RRDBNet()
        _net.load_state_dict(sd, strict=True)
        _net.eval()
    return _net


@torch.inference_mode()
def _run(arr):
    """arr: HxWx3 float32 0..1 -> 4H x 4W x 3"""
    t = torch.from_numpy(np.ascontiguousarray(arr.transpose(2, 0, 1)))[None]
    return _get()(t)[0].clamp(0, 1).numpy().transpose(1, 2, 0)


def upscale(img: Image.Image, tile=256, pad=12) -> Image.Image:
    a = np.asarray(img.convert('RGB'), dtype=np.float32) / 255.0
    H, W, _ = a.shape
    out = np.zeros((H * 4, W * 4, 3), dtype=np.float32)
    for y in range(0, H, tile):
        for x in range(0, W, tile):
            y0, x0 = max(0, y - pad), max(0, x - pad)
            y1, x1 = min(H, y + tile + pad), min(W, x + tile + pad)
            r = _run(a[y0:y1, x0:x1])
            ty1, tx1 = min(H, y + tile), min(W, x + tile)
            out[y * 4:ty1 * 4, x * 4:tx1 * 4] = r[(y - y0) * 4:(y - y0 + ty1 - y) * 4, (x - x0) * 4:(x - x0 + tx1 - x) * 4]
    return Image.fromarray((out * 255 + 0.5).astype(np.uint8))
