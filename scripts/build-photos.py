"""Build the site's photo files from the Pexels originals listed in src/data/photos.js.

Run after adding or changing a photo:  python3 scripts/build-photos.py [folder-of-originals]
Needs Pillow 11.3+. Writes public/photos/<name>-<width>.avif, one WebP fallback
per photo, and src/data/blur.json (tiny inline previews). Finished photos are
skipped: delete public/photos/<name>.webp to rebuild one.
"""
import base64, io, json, os, re, sys, urllib.request
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public/photos'
SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else None
# width: target size in bytes. Busy photos drop in quality until they fit.
WIDTHS = {640: 48_000, 828: 75_000, 1200: 130_000, 1760: 230_000}

def original(name, pid):
    if SRC and (SRC / f'{name}.jpg').exists():
        return Image.open(SRC / f'{name}.jpg').convert('RGB')
    url = f'https://images.pexels.com/photos/{pid}/pexels-photo-{pid}.jpeg?auto=compress&cs=tinysrgb&w=2000'
    req = urllib.request.Request(url, headers={'Accept': 'image/jpeg', 'User-Agent': 'Mozilla/5.0'})
    return Image.open(io.BytesIO(urllib.request.urlopen(req, timeout=60).read())).convert('RGB')

def encode(im, fmt, quality, **kw):
    b = io.BytesIO(); im.save(b, fmt, quality=quality, **kw); return b.getvalue()

def preview(im):
    tiny = im.convert('RGB').resize((20, round(im.height * 20 / im.width)), Image.LANCZOS)
    return 'data:image/webp;base64,' + base64.b64encode(encode(tiny, 'WEBP', 40)).decode()

def build(item):
    name, pid = item
    fallback = OUT / f'{name}.webp'  # written last, so it marks a finished photo
    if fallback.exists():
        return name, preview(Image.open(fallback))
    im = original(name, pid)
    at = lambda w: im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    for w, cap in WIDTHS.items():
        small = at(w)
        for q in (50, 44, 38, 32, 27):
            data = encode(small, 'AVIF', q, speed=8, max_threads=1)
            if len(data) <= cap: break
        (OUT / f'{name}-{w}.avif').write_bytes(data)
    fallback.write_bytes(encode(at(1200), 'WEBP', 50))
    return name, preview(im)

if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    items = re.findall(r'^  (\w+): p\((\d+)', (ROOT / 'src/data/photos.js').read_text(), re.M)
    with ProcessPoolExecutor(min(6, os.cpu_count() or 2)) as pool:
        blur = dict(pool.map(build, items))
    (ROOT / 'src/data/blur.json').write_text(json.dumps(blur, indent=1) + '\n')
    print(len(items), 'photos,', sum(f.stat().st_size for f in OUT.iterdir()) // 1024, 'KB')
