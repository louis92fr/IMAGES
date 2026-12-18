"""Builds the two single-file concept pages from src/.

Run:  python3 build.py
Writes kaliteas-grandpa.html and kaliteas-walt.html next to this file.
Each output file is self-contained: fonts, CSS, JavaScript, the before/after
photos and the character photos (src/photos/scenes/) are inlined, so the page
works offline and can be sent as one file.
"""
import base64
import pathlib
import re

HERE = pathlib.Path(__file__).resolve().parent
SRC = HERE / 'src'

FONTS = [  # (family, weight, style, file) — Fraunces and Poppins, SIL Open Font License
    ('Fraunces', 700, 'normal', 'fraunces-latin-700-normal.woff2'),
    ('Fraunces', 600, 'italic', 'fraunces-latin-600-italic.woff2'),
    ('Poppins', 400, 'normal', 'poppins-latin-400-normal.woff2'),
    ('Poppins', 600, 'normal', 'poppins-latin-600-normal.woff2'),
    ('Poppins', 700, 'normal', 'poppins-latin-700-normal.woff2'),
]


def b64(path):
    return base64.b64encode(path.read_bytes()).decode()


def font_faces():
    return '\n'.join(
        f"@font-face{{font-family:'{fam}';font-weight:{w};font-style:{st};font-display:swap;"
        f"src:url(data:font/woff2;base64,{b64(SRC / 'fonts' / f)}) format('woff2')}}"
        for fam, w, st, f in FONTS)


def build(name, out):
    html = (SRC / f'{name}.html').read_text(encoding='utf-8')
    css = (SRC / 'story.css').read_text(encoding='utf-8').replace('/*{{FONTS}}*/', font_faces())
    js = (SRC / 'story.js').read_text(encoding='utf-8')
    photos = (
        '/* Before/after photo from Kaliteas\'s own ad, used when CONFIG.images is empty. */\n'
        f'window.AD_PHOTOS = {{ before: "data:image/jpeg;base64,{b64(SRC / "photos" / f"{name}-before.jpg")}",\n'
        f'  after: "data:image/jpeg;base64,{b64(SRC / "photos" / f"{name}-after.jpg")}" }};'
    )
    # Character photos: one per screen, named by each screen's data-scene
    keys = sorted(set(re.findall(r'data-scene="([a-z0-9-]+)"', html)))
    photos += '\nwindow.SCENES = {\n' + ',\n'.join(
        f'  "{k}": "data:image/jpeg;base64,{b64(SRC / "photos" / "scenes" / f"{k}.jpg")}"' for k in keys) + '\n};'
    # Customers' own photos from their reviews on kaliteas.com
    rkeys = sorted(set(re.findall(r'photo: "([a-z0-9-]+)"', html)))
    photos += '\nwindow.REVIEW_PHOTOS = {\n' + ',\n'.join(
        f'  "{k}": "data:image/jpeg;base64,{b64(SRC / "photos" / "reviews" / f"{k}.jpg")}"' for k in rkeys) + '\n};'
    for key, val in (('/*{{CSS}}*/', css), ('/*{{JS}}*/', js), ('/*{{PHOTOS}}*/', photos)):
        assert html.count(key) == 1, (name, key)
        html = html.replace(key, val)
    (HERE / out).write_text(html, encoding='utf-8')
    print(out, f'{len(html.encode()) / 1024:.0f} KB')


build('grandpa', 'kaliteas-grandpa.html')
build('walt', 'kaliteas-walt.html')
