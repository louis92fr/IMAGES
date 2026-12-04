{
  // ----- Mobile menu -----
  const burger = document.getElementById('burger');
  const drawer = document.getElementById('drawer');
  const setMenu = open => {
    burger.classList.toggle('open', open);
    drawer.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  burger.addEventListener('click', () => setMenu(!drawer.classList.contains('open')));
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  matchMedia('(min-width: 961px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

  // ----- Collection / Lookbook tabs (#collection, #lookbook) -----
  const panels = ['collection', 'lookbook'];
  const showTab = (name, scroll) => {
    if (!panels.includes(name)) return;
    panels.forEach(p => {
      document.getElementById(p).hidden = p !== name;
      document.getElementById('tab-' + p).setAttribute('aria-selected', p === name);
    });
    document.querySelectorAll('.nav a[data-tab]').forEach(a => a.classList.toggle('on', a.dataset.tab === name));
    if (scroll) document.querySelector('.tabs-wrap').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  document.querySelectorAll('[data-tab]').forEach(el => el.addEventListener('click', e => {
    if (el.tagName === 'A') e.preventDefault();
    const name = el.dataset.tab;
    showTab(name, el.tagName === 'A');
    history.replaceState(null, '', '#' + name);
  }));
  const fromHash = () => showTab(location.hash.slice(1), false);
  addEventListener('hashchange', fromHash);
  fromHash();

  // ----- Product sheet -----
  const sheet = document.getElementById('sheet');
  const P = window.PRODUCTS || [];
  const el = id => document.getElementById(id);
  document.querySelectorAll('.card').forEach(card => card.addEventListener('click', () => {
    const p = P[+card.dataset.i];
    if (!p) return;
    const pic = card.querySelector('img').cloneNode();
    pic.removeAttribute('loading');
    pic.sizes = '(max-width: 720px) 100vw, 440px';
    el('sheetImg').replaceChildren(pic);
    el('sheetName').textContent = p.name;
    el('sheetMeta').textContent = p.meta;
    el('sheetText').textContent = p.text;
    sheet.showModal();
    document.body.classList.add('menu-open');
  }));
  const closeSheet = () => sheet.close();
  el('sheetClose').addEventListener('click', closeSheet);
  sheet.addEventListener('close', () => document.body.classList.remove('menu-open'));
  sheet.addEventListener('click', e => { if (e.target === sheet) closeSheet(); });
  el('sheetBtn').addEventListener('click', e => {
    e.preventDefault();
    closeSheet();
    document.getElementById('join').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.querySelector('#newsForm input')?.focus({ preventScroll: true }), 600);
  });

  // ----- Newsletter (front-end only until an email service is connected) -----
  el('newsForm').addEventListener('submit', e => {
    e.preventDefault();
    e.target.hidden = true;
    el('newsOk').hidden = false;
    document.activeElement.blur();
  });
}
