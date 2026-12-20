"""Builds the phone-viewable concept version in artifact/ from the two built pages.

Run python3 build.py first, then python3 build_artifact.py.
artifact/index.html is a small viewer: a banner that says these are concept pages,
tabs for the two pages (#grandpa, #walt) and the page itself in a frame.
In this version the buy button is switched off: tapping it shows a short note
instead of opening the real store, so the page can't be used as a live store page.
"""
import pathlib

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE / 'artifact'
OUT.mkdir(exist_ok=True)

OFF = '''<script>
{
  const note = document.createElement('div');
  note.setAttribute('role', 'status');
  note.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translate(-50%,20px);z-index:99;width:min(88vw,420px);' +
    'background:#F7F3EC;color:#14212C;border-radius:14px;padding:14px 18px;font:500 15px/1.4 Poppins,system-ui,sans-serif;' +
    'box-shadow:0 10px 30px #0006;opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;text-align:center';
  note.textContent = 'Concept page: on the live version, this button opens your checkout with the chosen bundle.';
  document.body.appendChild(note);
  let t;
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-cta], a[href^="http"]');
    if (!a) return;
    e.preventDefault();
    note.style.opacity = '1'; note.style.transform = 'translate(-50%,0)';
    clearTimeout(t); t = setTimeout(() => { note.style.opacity = '0'; note.style.transform = 'translate(-50%,20px)'; }, 3200);
  }, true);
}
</script>
</body>'''

for name in ('grandpa', 'walt'):
    html = (HERE / f'kaliteas-{name}.html').read_text(encoding='utf-8')
    # The store link becomes the offer screen, so nothing on the page points at the real store
    old = "const home = () => (filled(CONFIG.checkoutUrl) ? CONFIG.checkoutUrl : 'https://kaliteas.com');"
    assert html.count(old) == 1, name
    html = html.replace(old, "const home = () => '#offer';")
    assert html.count('checkoutUrl: "https://kaliteas.com"') == 1, name
    html = html.replace('checkoutUrl: "https://kaliteas.com"', 'checkoutUrl: ""')
    assert html.count('href="https://kaliteas.com"') == 1, name
    html = html.replace('href="https://kaliteas.com"', 'href="#offer"')
    assert html.count('</body>') == 1, name
    html = html.replace('</body>', OFF)
    (OUT / f'{name}.html').write_text(html, encoding='utf-8')
    print(f'artifact/{name}.html', f'{len(html.encode()) / 1024:.0f} KB')
