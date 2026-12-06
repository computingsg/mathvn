# Usage: python3 tools/grab_ai.py <cloud-browser screenshot.png> <out.webp> [maxw=1200]
# Crops the dark browser background around an image shown full-window, saves WebP for the site.
import sys, numpy as np
from PIL import Image
src, out = sys.argv[1], sys.argv[2]; maxw = int(sys.argv[3]) if len(sys.argv) > 3 else 1200
im = Image.open(src).convert('RGB'); a = np.asarray(im).astype(int)
dark = (np.abs(a - a[2, 2]).sum(2) < 18)          # browser's dark backdrop colour
ys = np.where((~dark).mean(1) > .5)[0]; xs = np.where((~dark).mean(0) > .5)[0]
box = (xs.min() + 1, ys.min() + 1, xs.max(), ys.max())
im = im.crop(box)
if im.width > maxw: im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
im.save(out, 'WEBP', quality=84, method=6)
print(out, im.size, box)
