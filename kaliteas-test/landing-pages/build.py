"""Builds the two single-file concept pages from src/.

Run:  python3 build.py
Writes kaliteas-grandpa.html and kaliteas-walt.html next to this file.
Each output file is self-contained: CSS, JavaScript and the two hero photos are inlined.
"""
import base64
import pathlib

HERE = pathlib.Path(__file__).resolve().parent
SRC = HERE / 'src'


def data_uri(path):
    return 'data:image/jpeg;base64,' + base64.b64encode(path.read_bytes()).decode()


def build(name, out):
    html = (SRC / f'{name}.html').read_text(encoding='utf-8')
    css = (SRC / 'shared.css').read_text(encoding='utf-8')
    js = (SRC / 'shared.js').read_text(encoding='utf-8')
    photos = (
        '/* Before/after photo from Kaliteas\'s own ad, used when CONFIG.images is empty. */\n'
        f'window.AD_PHOTOS = {{ before: "{data_uri(SRC / "photos" / f"{name}-before.jpg")}",\n'
        f'  after: "{data_uri(SRC / "photos" / f"{name}-after.jpg")}" }};'
    )
    for key, val in (('/*{{CSS}}*/', css), ('/*{{JS}}*/', js), ('/*{{PHOTOS}}*/', photos)):
        assert html.count(key) == 1, (name, key)
        html = html.replace(key, val)
    (HERE / out).write_text(html, encoding='utf-8')
    print(out, f'{len(html.encode()) / 1024:.0f} KB')


build('grandpa', 'kaliteas-grandpa.html')
if (SRC / 'walt.html').exists():
    build('walt', 'kaliteas-walt.html')
