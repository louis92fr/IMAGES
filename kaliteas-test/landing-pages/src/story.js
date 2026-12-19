/* ---------- Kaliteas story pages: shared code for both pages ---------- */
const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const ROOT = document.documentElement;
ROOT.classList.add('js');
if (RM) ROOT.classList.add('rm');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const filled = v => v !== undefined && v !== null && String(v).trim() !== '';
const ph = t => `<mark class="ph">[${esc(t)}]</mark>`;
const show = (v, t) => (filled(v) ? esc(v) : ph(t));
const lerp = (a, b, p) => a + (b - a) * p;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
/* "€49,95", "$49.95" or "1.234,50" → a number */
const toNumber = v => { let s = String(v || '').replace(/[^0-9,.]/g, ''); s = /,\d{1,2}$/.test(s) ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, ''); return parseFloat(s) || 0; };
const easeOut = p => 1 - Math.pow(1 - p, 3);
const easeIn = p => p * p * p;
const easeInOut = p => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const easeOutBack = p => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); };
const restart = (el, cls) => { el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls); };
const home = () => (filled(CONFIG.checkoutUrl) ? CONFIG.checkoutUrl : 'https://kaliteas.com');

/* ---------- Drawings ---------- */
const INK = '#2B2724';
function upperPath(dent) {
  const k = clamp(dent, 0, 3) / 3;
  const c1x = 14 + 24 * k, c2x = 16 + 16 * k, ex = 26 + 9 * k, ey = 34 + 5 * k;
  return `M18 80 C${c1x} 60 ${c2x} ${44 + 4 * k} ${ex} ${ey} C34 28 48 28 58 34 C66 40 74 44 84 42 C96 40 104 30 112 22 C116 18 124 18 127 24 C140 40 170 56 200 64 C220 68 232 74 234 80 Z`;
}
/* A generic white running shoe, side view, toe to the right. 240 x 120 units. */
function shoe(o = {}) {
  const dirty = !!o.dirty, dent = o.dent || 0;
  const up = dirty ? '#E2DBD1' : '#FFFFFF', mid = dirty ? '#D9CFC2' : '#FAFAF9';
  const dot = dirty ? '#B0A597' : '#DCD8D2', lace = dirty ? '#8B7D6B' : INK;
  let s = `<g class="shoe">`;
  s += `<path d="M14 78 C9 86 10 99 22 104 C62 113 150 113 196 105 C214 101 228 93 235 82 C170 84 80 82 14 78 Z" fill="${mid}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
  s += `<path d="M30 93 C90 99 168 99 222 89" fill="none" stroke="${dirty ? '#B5A999' : '#E7E5E4'}" stroke-width="2.5" stroke-linecap="round"/>`;
  if (dirty) s += `<path d="M24 104 C62 112 150 112 196 104 C212 100 226 92 233 84" fill="none" stroke="#8B7D6B" stroke-width="6" stroke-linecap="round" opacity=".8"/>`;
  s += `<path class="upper" d="${upperPath(dent)}" fill="${up}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
  [[56, 46, 160], [64, 34, 192], [72, 28, 214]].forEach(([y, a, b], r) => { for (let x = a + (r % 2) * 6; x <= b; x += 12) s += `<circle cx="${x}" cy="${y}" r="1.7" fill="${dot}"/>`; });
  [[137, 33], [149, 42], [161, 49], [173, 55], [185, 59]].forEach(([x, y]) => { s += `<path d="M${x + 5} ${y - 8} L${x - 5} ${y + 7}" stroke="${lace}" stroke-width="2.4" stroke-linecap="round"/>`; });
  s += `<path d="M22 44 C24 38 28 34 33 32" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" opacity=".5"/>`;
  if (dirty) s += `<ellipse cx="206" cy="74" rx="18" ry="6" fill="#9C8E7E" opacity=".35"/><ellipse cx="120" cy="70" rx="14" ry="5" fill="#9C8E7E" opacity=".25"/><ellipse cx="60" cy="60" rx="10" ry="6" fill="#9C8E7E" opacity=".22"/>`;
  s += `<path class="toegap" d="M206 80 L234 80 L231 74 Z" fill="${INK}" opacity="${(o.lift || 0) / 3}"/>`;
  return s + `</g>`;
}
const SHOE_SILHOUETTE = 'M14 78 C9 86 10 99 22 104 C62 113 150 113 196 105 C214 101 228 93 235 82 L234 80 C232 74 220 68 200 64 C170 56 140 40 127 24 C124 18 116 18 112 22 C104 30 96 40 84 42 C74 44 66 40 58 34 C48 28 34 28 26 34 C16 44 14 60 18 80 Z';
/* A padded, quilted pouch centered on 0,0. */
function bag(w, h, o = {}) {
  const x = -w / 2, y = -h / 2, r = Math.min(w, h) * 0.3;
  let s = `<g class="bag"><rect class="bagfill" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
  for (let i = 1; i < 4; i++) {
    const qx = x + (w * i) / 4;
    s += `<path d="M${qx} ${y + 6} C${qx - 8} ${y + h * 0.35} ${qx + 8} ${y + h * 0.65} ${qx} ${y + h - 6}" fill="none" class="bagline" stroke-width="2"/>`;
  }
  if (!o.noZip) {
    s += `<path d="M${x + r * 0.7} ${y + 9} L${x + w - r * 0.7} ${y + 9}" stroke="#C9C9CF" stroke-width="2.5" stroke-dasharray="3 3"/>`;
    s += `<rect x="${x + w - r * 0.7 - 4}" y="${y + 4}" width="10" height="14" rx="3" fill="#D4D4D8"/>`;
  }
  if (o.shoeIcon) s += `<g transform="translate(${-w * 0.27} ${-h * 0.12}) scale(${(w * 0.54) / 240})"><path d="${SHOE_SILHOUETTE}" fill="#fff" opacity=".8"/></g>`;
  return s + `</g>`;
}
const ICONS = {
  fibers: `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 20c1-5 1-9 0-14"/><path d="M9 20c1-5 1-9 0-14"/><path d="M14 20c1-5 1-9 0-14"/><path d="M19 20c1-5 1-9 0-14"/></g></svg>`,
  pad: `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="6"/><path d="M9 6v12M15 6v12"/></g></svg>`,
  one: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 15c0 2 1 3 3 3h13c1.5 0 2-1 2-2l-4-2-4-5-2 1-2 2-3-3c-2 0-3 3-3 6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  cold: `<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/></g></svg>`
};

/* The washing-machine drum */
const DRUM = { cx: 160, cy: 160, r: 96, H: 1500 };
function clockPos(deg, r = DRUM.r) { const a = (deg * Math.PI) / 180; return [DRUM.cx + r * Math.sin(a), DRUM.cy - r * Math.cos(a)]; }
function drumMarkup(o = {}) {
  let holes = '';
  [118, 92, 64].forEach((rr, ring) => {
    const n = [26, 20, 14][ring];
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + ring * 0.2; holes += `<circle cx="${160 + rr * Math.cos(a)}" cy="${160 + rr * Math.sin(a)}" r="3.2" fill="#DEDAD4"/>`; }
  });
  let paddles = '';
  [0, 120, 240].forEach(d => { paddles += `<g transform="rotate(${d} 160 160)"><path d="M148 22 Q160 44 172 22 Z" fill="#CFCAC3" stroke="#A8A29E" stroke-width="2" stroke-linejoin="round"/></g>`; });
  const st = o.state || { x: 160, y: 258, rot: 0 };
  const shoeG = `<g transform="scale(.6) translate(-120 -60)">${shoe({ dent: o.dent || 0, lift: o.lift || 0 })}</g>`;
  const bagG = `<g class="d-bag" style="display:${o.mode === 'with' ? 'inline' : 'none'}">${bag(170, 98, { shoeIcon: true })}</g>`;
  return `<svg viewBox="0 0 320 320"${o.label ? ` role="img" aria-label="${esc(o.label)}"` : ' aria-hidden="true"'}>
    <g class="drum-shake">
      <circle cx="160" cy="160" r="156" fill="#ECE9E4" stroke="#A8A29E" stroke-width="3"/>
      <circle cx="160" cy="160" r="141" fill="#F7F6F3" stroke="#A8A29E" stroke-width="2.5"/>
      <g class="drum-rot">${holes}${paddles}</g>
      <g class="mover" transform="translate(${st.x} ${st.y}) rotate(${st.rot})"><g class="d-shoe">${shoeG}</g>${bagG}</g>
      <text class="thunk" x="0" y="0" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="30" fill="${INK}" opacity="${o.thunk ? 1 : 0}" transform="translate(196 176) rotate(-8)">THUNK</text>
    </g></svg>`;
}
function drumStill(mode) {
  const [x, y] = clockPos(135), state = { x, y, rot: -45 };
  return mode === 'with' ? drumMarkup({ mode: 'with', state }) : drumMarkup({ mode: 'without', state, dent: 3, lift: 3, thunk: true });
}
/* Inside the bag: fibers all around, dirt coming off */
function fibersArt() {
  const X = 30, Y = 34, W = 260, H = 136, R = 42; let fibs = '', i = 0;
  const add = (x, y, deg) => { fibs += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg.toFixed(1)})"><line class="fib" style="--i:${i++}" x1="0" y1="0" x2="0" y2="-17"/></g>`; };
  for (let x = X + R; x <= X + W - R; x += 16) { add(x, Y, 180); add(x, Y + H, 0); }
  for (let y = Y + R; y <= Y + H - R; y += 16) { add(X, y, 90); add(X + W, y, -90); }
  [[X + R, Y + R, 180, 270], [X + W - R, Y + R, 270, 360], [X + W - R, Y + H - R, 0, 90], [X + R, Y + H - R, 90, 180]].forEach(([cx, cy, a0, a1]) => {
    for (let a = a0 + 22; a < a1; a += 23) { const r = (a * Math.PI) / 180; add(cx + R * Math.cos(r), cy + R * Math.sin(r), a - 90); }
  });
  const dots = [[92, 118], [120, 128], [150, 131], [182, 129], [214, 121], [236, 110], [110, 100], [140, 104], [170, 108], [200, 100], [132, 88], [86, 101]];
  return `<svg viewBox="0 0 320 200" role="img" aria-label="Inside the bag: soft fibers on every side of the shoe scrub the dirt off.">
    <rect class="bagfill" x="14" y="18" width="292" height="168" rx="56"/>
    <rect x="${X}" y="${Y}" width="${W}" height="${H}" rx="${R}" fill="#F1EFEC"/>${fibs}
    <g transform="translate(62 53) scale(.82)">${shoe()}</g>${dots.map((d, k) => `<circle class="dirt" style="--i:${k}" cx="${d[0]}" cy="${d[1]}" r="4.5"/>`).join('')}</svg>`;
}
/* One shoe goes in, the bag zips shut */
function zipArt() {
  return `<svg viewBox="0 0 320 214" role="img" aria-label="One shoe goes into a padded bag, and the bag zips shut.">
    <defs><clipPath id="zClip"><rect x="0" y="-200" width="320" height="274"/></clipPath></defs>
    <g class="z-bag"><g transform="translate(160 138)">${bag(236, 140, { noZip: true })}</g>
      <g class="z-in" transform="translate(96 110) scale(.53)"><path d="${SHOE_SILHOUETTE}" fill="#fff" opacity=".8"/></g>
      <path d="M66 78 L254 78" stroke="#C9C9CF" stroke-width="3" stroke-dasharray="4 4"/>
      <path class="z-zip" d="M66 78 L256 78" stroke="#FAFAF9" stroke-width="4" stroke-linecap="round"/>
      <rect class="z-pull" x="58" y="69" width="14" height="20" rx="4" fill="#F5F5F4" stroke="${INK}" stroke-width="2"/></g>
    <g clip-path="url(#zClip)"><g class="z-shoe"><g transform="translate(88 0) scale(.6)">${shoe()}</g></g></g></svg>`;
}
/* Two bags, ready to go */
function bagsArt() {
  return `<svg viewBox="0 0 320 200" role="img" aria-label="A pair of padded Kaliteas bags, one for each shoe.">
    <g class="drop b1"><g transform="translate(96 104)">${bag(124, 108, { shoeIcon: true })}</g></g>
    <g class="drop b2"><g transform="translate(224 104)">${bag(124, 108, { shoeIcon: true })}</g></g></svg>`;
}
/* The bottom of a shoe, with tread */
function soleSVG() {
  const outline = 'M30 85 C30 52 52 40 84 42 C112 44 132 56 160 54 C196 50 226 30 262 34 C294 38 306 62 306 85 C306 108 294 132 262 136 C226 140 196 120 160 116 C132 114 112 126 84 128 C52 130 30 118 30 85 Z';
  let grooves = '';
  for (let x = 44; x < 300; x += 15) grooves += `<path d="M${x} 30 L${x + 11} 85 L${x} 140" fill="none" stroke="#7E766C" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<svg viewBox="0 0 336 170" aria-hidden="true"><defs><clipPath id="soleClip"><path d="${outline}"/></clipPath></defs>
    <path d="${outline}" fill="#CFC6B9"/><g clip-path="url(#soleClip)">${grooves}
    <ellipse cx="66" cy="85" rx="40" ry="36" fill="#DDD6CB" opacity=".55"/>
    <circle cx="210" cy="70" r="3" fill="#8B7D6B"/><circle cx="150" cy="96" r="2.5" fill="#8B7D6B"/><circle cx="250" cy="104" r="3" fill="#8B7D6B"/></g>
    <path d="${outline}" fill="none" stroke="${INK}" stroke-width="3"/></svg>`;
}
/* A close-up of shoe mesh: loops of fabric with dirt on top and deep in the weave */
function meshSVG(cls) {
  let loops = '', top = '', deep = '', strands = '';
  const xs = []; for (let i = 0; i < 13; i++) xs.push(18 + i * 22);
  xs.forEach(x => { loops += `<path d="M${x} 152 C${x} 100 ${x + 14} 100 ${x + 14} 152" fill="none" stroke="#CFC8BE" stroke-width="7" stroke-linecap="round"/>`; });
  [0, 2, 3, 5, 7, 8, 10, 12].forEach((i, k) => { top += `<circle class="dot top" style="--i:${k}" cx="${xs[i] + 7}" cy="104" r="5.5"/>`; });
  [0, 1, 3, 4, 6, 8, 9, 11].forEach((i, k) => { deep += `<circle class="dot deep" style="--i:${k}" cx="${xs[i] + 18}" cy="141" r="5.5"/>`; });
  [1, 3, 4, 6, 8, 10, 11].forEach((i, k) => {
    const gx = xs[i] + 18, lean = [-26, 18, -12, 24, -20, 10, -16][k];
    strands += `<path class="strand" d="M${gx + lean} -4 C${gx + lean * 0.6 - 8} 40 ${gx + 8} 96 ${gx} 140"/>`;
  });
  const brush = `<g class="brush"><rect x="0" y="62" width="122" height="12" rx="6" fill="#64748B"/><rect x="118" y="56" width="54" height="20" rx="6" fill="#475569"/>
    ${Array.from({ length: 10 }, (_, k) => `<path d="M${123 + k * 5} 76 L${123 + k * 5} 100" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>`).join('')}</g>`;
  return `<svg viewBox="0 44 320 126" class="${cls || ''}" aria-hidden="true">
    <rect x="8" y="150" width="304" height="13" rx="5" fill="#A8A29E"/>${loops}${deep}${top}
    ${brush}<g class="fbr"><g class="drop-in">${strands}</g></g></svg>`;
}

/* ---------- CONFIG → page ---------- */
function applyConfig() {
  ROOT.style.setProperty('--bag', CONFIG.bagColor || '#3F3F46');
  $$('[data-cfg]').forEach(el => { el.innerHTML = show(CONFIG[el.dataset.cfg], el.dataset.ph || 'TO FILL IN'); });
  const logo = $('.logo');
  if (logo) logo.innerHTML = filled(CONFIG.images && CONFIG.images.logo) ? `<img src="${esc(CONFIG.images.logo)}" alt="Kaliteas">` : `<span class="wordmark">Kaliteas</span>`;
  $$('a[data-cta]').forEach(a => { a.href = home(); });
  $$('[data-icon]').forEach(el => { el.innerHTML = ICONS[el.dataset.icon] || ''; });
  renderBundles();
}
function renderBundles() {
  const box = $('[data-bundles]'); if (!box) return;
  const list = CONFIG.bundles || [];
  box.innerHTML = list.map((b, i) => `<label class="bundle${filled(b.tag) ? ' tagged' : ''}">
      ${filled(b.tag) ? `<span class="btag">${esc(b.tag)}</span>` : ''}
      <input type="radio" name="bundle" value="${i}">
      <span class="tick" aria-hidden="true"><svg viewBox="0 0 18 18"><path d="M4 9.5l3.2 3.2L14 6"/></svg></span>
      <span class="name">${show(b.label, 'BUNDLE NAME')}<span class="contents">${show(b.contents, "WHAT'S IN THIS BUNDLE")}</span></span>
      <span class="price">${filled(b.was) ? `<s class="was"><span class="sr">Was </span>${esc(b.was)}</s>` : ''}<span class="now">${show(b.price, 'PRICE')}</span>${filled(b.off) ? `<span class="off">${esc(b.off)}</span>` : ''}</span>
    </label>`).join('');
  const cta = $('a[data-cta="bundle"]');
  const pick = i => {
    $$('.bundle', box).forEach((l, j) => { l.classList.toggle('sel', j === i); $('input', l).checked = j === i; });
    const b = list[i] || {};
    if (cta) cta.href = filled(b.url) ? b.url : home();
  };
  $$('input', box).forEach(inp => inp.addEventListener('change', () => pick(Number(inp.value))));
  pick(clamp(Number(CONFIG.defaultBundle) || 0, 0, Math.max(0, list.length - 1)));
}

/* ---------- Visuals: each screen's photo or animation ----------
   Each returns { start(), stop() }. Only the screen on view runs. */
const VISUALS = {
  wipe(el) {
    el.classList.add('wipe');
    const imgs = CONFIG.images || {}, photos = window.AD_PHOTOS || {};
    const src = k => (filled(imgs[k]) ? imgs[k] : photos[k]);
    el.innerHTML = `<div class="pic after"></div><div class="pic before"></div><div class="line"></div>
      <span class="tag t-before">Before</span><span class="tag t-after">After one wash</span>`;
    $('.after', el).style.setProperty('--pic', `url("${src('after')}")`);
    $('.before', el).style.setProperty('--pic', `url("${src('before')}")`);
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', el.dataset.label || 'The same white sneaker before and after one wash in a Kaliteas bag: grey and dirty before, white after.');
  },
  photo(el) {
    const imgs = CONFIG.images || {}, photos = window.AD_PHOTOS || {};
    const k = el.dataset.which || 'after';
    el.innerHTML = `<div class="pic"></div>`;
    $('.pic', el).style.setProperty('--pic', `url("${filled(imgs[k]) ? imgs[k] : photos[k]}")`);
    el.setAttribute('aria-hidden', 'true');
  },
  scene(el) {
    // A photo of the ad's characters, inlined by build.py as window.SCENES[key]
    const k = el.dataset.scene, scenes = window.SCENES || {};
    el.innerHTML = `<div class="pic"></div>`;
    const pic = $('.pic', el);
    if (scenes[k]) pic.style.setProperty('--pic', `url("${scenes[k]}")`);
    if (el.dataset.pos) pic.style.setProperty('--pos', el.dataset.pos);
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', el.dataset.label || '');
  },
  drum(el) {
    // data-mode: "without", "with", or "both" (one after the other)
    const seq = el.dataset.mode === 'both' ? ['without', 'with'] : [el.dataset.mode];
    const caps = { without: el.dataset.capWithout || '', with: el.dataset.capWith || '' };
    const pills = { without: el.dataset.pillWithout || 'Without a bag', with: el.dataset.pillWith || 'In a Kaliteas bag' };
    const label = el.dataset.label || '';
    el.innerHTML = `<span class="pill"></span><div class="art"></div><p class="cap" aria-hidden="true"><span></span></p>`;
    el.classList.add('has-cap');
    const art = $('.art', el), pill = $('.pill', el), cap = $('.cap', el), capT = $('.cap span', el);
    el.setAttribute('role', 'img'); el.setAttribute('aria-label', label);
    if (RM) {
      if (seq.length === 2) {
        pill.remove(); el.classList.remove('has-cap');
        art.innerHTML = `<div class="static-pair">${seq.map(m => `<figure>${drumStill(m)}<figcaption>${esc(pills[m])}: ${esc(caps[m])}</figcaption></figure>`).join('')}</div>`;
        cap.remove();
      } else {
        pill.textContent = pills[seq[0]]; art.innerHTML = drumStill(seq[0]); capT.textContent = caps[seq[0]]; cap.classList.add('show');
      }
      return null;
    }
    art.innerHTML = drumMarkup({});
    const svg = $('svg', art), rot = $('.drum-rot', svg), mover = $('.mover', svg), bagG = $('.d-bag', svg),
      shakeG = $('.drum-shake', svg), thunk = $('.thunk', svg), upper = $('.upper', svg), toegap = $('.toegap', svg);
    let k = 0, mode = seq[0], phase = 'play', t = 0, hold = 0, rotA = 0, hits = 0, impactAt = -1, impactT = -9999, last = 0, raf = 0, on = false;
    const setMode = m => {
      mode = m; hits = 0; t = 0; impactAt = -1; pill.textContent = pills[m];
      bagG.style.display = m === 'with' ? 'inline' : 'none'; bagG.setAttribute('transform', '');
      upper.setAttribute('d', upperPath(0)); toegap.setAttribute('opacity', 0);
      cap.classList.remove('show');
    };
    const place = (x, y, r) => mover.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)})`);
    const onImpact = () => {
      impactT = performance.now();
      if (mode === 'without') { upper.setAttribute('d', upperPath(hits)); toegap.setAttribute('opacity', hits / 3); }
    };
    const frame = () => {
      const H = DRUM.H, u = t % H, n = Math.floor(t / H);
      if (u < 700) { const p = easeOut(u / 700), th = lerp(180, 300, p); const [x, y] = clockPos(th); place(x, y, th - 180); }
      else if (u < 1150) {
        const p = easeIn((u - 700) / 450), [x0, y0] = clockPos(300), [x1, y1] = clockPos(135), cx = 178, cy = 92;
        place((1 - p) * (1 - p) * x0 + 2 * (1 - p) * p * cx + p * p * x1, (1 - p) * (1 - p) * y0 + 2 * (1 - p) * p * cy + p * p * y1, lerp(120, 315, p));
      } else {
        if (impactAt !== n) { impactAt = n; hits = n + 1; onImpact(); }
        const p = easeInOut((u - 1150) / 350), th = lerp(135, 180, p); const [x, y] = clockPos(th); place(x, y, lerp(315, 360, p));
      }
    };
    const effects = now => {
      const d = now - impactT;
      if (mode === 'without') {
        const s = d < 120 ? Math.sin(d / 12) * 3 * (1 - d / 120) : 0;
        shakeG.setAttribute('transform', `translate(${s.toFixed(2)} 0)`);
        const sc = d < 120 ? lerp(0.6, 1, d / 120) : 1, op = d < 120 ? 1 : d < 520 ? 1 - (d - 120) / 400 : 0;
        thunk.setAttribute('opacity', op.toFixed(2));
        thunk.setAttribute('transform', `translate(196 176) rotate(-8) scale(${sc.toFixed(2)})`);
      } else {
        shakeG.setAttribute('transform', ''); thunk.setAttribute('opacity', 0);
        if (d < 300) { const p = easeOutBack(d / 300); bagG.setAttribute('transform', `scale(${lerp(1.1, 1, p).toFixed(3)} ${lerp(0.9, 1, p).toFixed(3)})`); }
        else bagG.setAttribute('transform', '');
      }
    };
    const loop = now => {
      if (!on) return;
      const dt = Math.min(now - last, 50); last = now;
      if (!document.hidden) {
        rotA = (rotA + dt * 0.05) % 360; rot.setAttribute('transform', `rotate(${rotA.toFixed(1)} 160 160)`);
        if (phase === 'play') {
          t += dt;
          if (t >= DRUM.H * 3) { t = DRUM.H * 3 - 1; frame(); capT.textContent = caps[mode]; if (caps[mode]) cap.classList.add('show'); phase = 'hold'; hold = 0; }
          else frame();
        } else if (phase === 'hold') {
          hold += dt;
          if (hold >= 2400) { k = (k + 1) % seq.length; setMode(seq[k]); phase = 'play'; }
        }
        effects(now);
      }
      raf = requestAnimationFrame(loop);
    };
    setMode(seq[0]);
    return {
      start() { on = true; k = 0; setMode(seq[0]); phase = 'play'; last = performance.now(); raf = requestAnimationFrame(loop); },
      stop() { on = false; cancelAnimationFrame(raf); }
    };
  },
  fibers(el) { return stageLoop(el, fibersArt(), 6200); },
  bags(el) { return stageLoop(el, bagsArt(), 0); },
  zip(el) {
    const steps = (el.dataset.steps || 'One shoe in each bag|Zip it shut|Regular wash, cold water').split('|');
    el.innerHTML = `<span class="pill"><span class="seq z-seq">${steps.map(s => `<span>${esc(s)}</span>`).join('')}</span></span><div class="art">${zipArt()}</div>`;
    if (RM) $('.pill', el).textContent = 'Zipped and ready to wash';
    return null;
  },
  flip(el) {
    el.innerHTML = `<span class="pill"><span class="seq f-seq"><span>The top</span><span>Now turn it over</span></span></span>
      <div class="art"><div class="flip"><div class="flip-card"><div class="face front"><svg viewBox="0 0 260 140" aria-hidden="true"><g transform="translate(10 10)">${shoe({ dirty: true })}</g></svg></div><div class="face back">${soleSVG()}</div></div></div></div>`;
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'A grey, dirty sneaker turns over to show its sole. The tread is still deep.');
    if (RM) { $('.flip-card', el).classList.add('over'); $('.pill', el).textContent = 'The tread'; }
    return null;
  },
  mesh(el) {
    const caps = { brush: el.dataset.capBrush || 'Only the top gets clean.', bag: el.dataset.capBag || 'Clean down in the mesh.' };
    el.innerHTML = `<span class="pill"></span><div class="art"></div><p class="cap" aria-hidden="true"><span></span></p>`;
    el.classList.add('has-cap');
    const art = $('.art', el), pill = $('.pill', el), cap = $('.cap', el), capT = $('.cap span', el);
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'A close-up of shoe mesh. A toothbrush only cleans the dirt on top. The bag\'s fibers reach down into the weave and clean all of it.');
    if (RM) {
      pill.remove(); cap.remove(); el.classList.remove('has-cap');
      art.innerHTML = `<div class="static-pair mesh-pair"><figure>${meshSVG('m-brush st-brush')}<figcaption>Toothbrush: ${esc(caps.brush)}</figcaption></figure><figure>${meshSVG('m-bag st-bag')}<figcaption>Kaliteas bag: ${esc(caps.bag)}</figcaption></figure></div>`;
      return null;
    }
    art.innerHTML = meshSVG('m-brush');
    const svg = $('svg', art); let timers = [];
    const set = m => {
      svg.classList.remove('m-brush', 'm-bag', 'play'); void svg.getBoundingClientRect();
      svg.classList.add('m-' + m, 'play'); cap.classList.remove('show');
      pill.textContent = m === 'brush' ? 'A toothbrush' : 'Inside a Kaliteas bag';
    };
    const say = m => () => { capT.textContent = caps[m]; cap.classList.add('show'); };
    const cycle = () => {
      set('brush');
      timers = [setTimeout(say('brush'), 2300), setTimeout(() => set('bag'), 4300), setTimeout(say('bag'), 7900), setTimeout(cycle, 10600)];
    };
    return { start() { cycle(); }, stop() { timers.forEach(clearTimeout); timers = []; } };
  },
  bars(el) {
    const price = (CONFIG.bundles && CONFIG.bundles[0] && CONFIG.bundles[0].price) || '';
    el.innerHTML = `<span class="pill">What it costs</span><div class="art"><div class="bars">
      <div><div class="bar-label"><span>A new pair of Hokas</span><strong>$180</strong></div><div class="bar b1"></div></div>
      <div><div class="bar-label"><span>Kaliteas bags for one pair</span><strong>${show(price, 'PRICE OF 1 SET')}</strong></div><div class="bar b2"></div></div>
    </div></div>`;
    const n = toNumber(price), b2 = $('.b2', el);
    if (n > 0) b2.style.width = clamp((n / 180) * 100, 8, 100) + '%'; else { b2.style.width = '25%'; b2.classList.add('ph-bar'); }
    const bars = $('.bars', el);
    if (RM) { bars.classList.add('in'); return null; }
    return { start() { bars.classList.remove('in'); setTimeout(() => bars.classList.add('in'), 350); }, stop() { bars.classList.remove('in'); } };
  }
};
/* A stage that replays its drawing's CSS animation every `period` ms (0 = once). */
function stageLoop(el, svg, period) {
  el.innerHTML = `${el.dataset.pill ? `<span class="pill">${esc(el.dataset.pill)}</span>` : ''}<div class="art">${svg}</div>`;
  const art = $('.art', el); let iv = 0;
  if (RM) return null;
  return {
    start() { restart(art, 'play'); if (period) iv = setInterval(() => restart(art, 'play'), period); },
    stop() { clearInterval(iv); art.classList.remove('play'); }
  };
}

/* ---------- Comparison table ---------- */
function initCompare() {
  const t = $('#cmp'); if (!t) return null;
  const glyph = { yes: 'M6 15.5 L12.5 22 L24 9', no: 'M9 9 L21 21 M21 9 L9 21', na: 'M9 15 L21 15' };
  const words = { yes: 'Yes', no: 'No', na: 'Not used in the machine' };
  $$('[data-mk]', t).forEach(td => { const k = td.dataset.mk; td.innerHTML = `<svg class="mk ${k}" viewBox="0 0 30 30" aria-hidden="true"><path d="${glyph[k]}"/></svg><span class="sr">${words[k]}</span>`; });
  const rows = $$('tbody tr', t); let timers = [];
  return {
    start() {
      $$('.mk', t).forEach(m => m.classList.remove('on')); let d = 500;
      for (let c = 1; c <= 4; c++) rows.forEach(r => { const m = $('.mk', r.children[c]); timers.push(setTimeout(() => m.classList.add('on'), d)); d += 130; });
    },
    stop() { timers.forEach(clearTimeout); timers = []; }
  };
}

/* ---------- Reviews carousel ---------- */
function initReviews() {
  const rail = $('.rail'); if (!rail) return null;
  const rs = $('[data-rating]'); if (rs) rs.innerHTML = show(CONFIG.ratingSummary, "STAR RATING AND REVIEW COUNT");
  const list = (CONFIG.reviews || []).slice(0, 4);
  rail.innerHTML = list.map((r, i) => {
    const n = Number(r.stars);
    const stars = n > 0 ? `<span class="stars" aria-label="${n} out of 5 stars">${'★'.repeat(Math.round(n))}</span>` : ph('STARS');
    const name = filled(r.name) ? esc(r.name) : '';
    const pics = window.REVIEW_PHOTOS || {}, pic = filled(r.photo) ? (pics[r.photo] || (/^https?:|^data:/.test(r.photo) ? r.photo : '')) : '';
    return `<article class="review" aria-roledescription="slide" aria-label="Review ${i + 1} of ${list.length}">
      ${pic ? `<div class="shot"><img src="${esc(pic)}" alt="${esc((filled(r.name) ? r.name : 'The customer') + '’s photo of the shoes')}" draggable="false"></div>` : ''}
      <div class="top">${stars}</div>
      <blockquote>${filled(r.text) ? '“' + esc(r.text) + '”' : ph('REAL CUSTOMER REVIEW, WORD FOR WORD')}</blockquote>
      <div class="who"><span class="initial" aria-hidden="true">${name ? esc(name.trim()[0]) : '?'}</span><span><b>${name || ph('NAME AS KALITEAS SHOWS IT')}</b>${filled(r.detail) ? `<small>${esc(r.detail)}</small>` : ''}</span></div>
    </article>`;
  }).join('');
  const cards = Array.from(rail.children), dotsBox = $('.dots');
  dotsBox.innerHTML = cards.map((_, i) => `<button type="button" aria-label="Show review ${i + 1} of ${cards.length}"></button>`).join('');
  const dots = $$('button', dotsBox);
  let timer = 0, fx = null, sx = 0, sy = 0, active = false;
  const current = () => cards.indexOf(rail.firstElementChild);
  const indicators = () => dots.forEach((b, j) => b.setAttribute('aria-current', String(j === current())));
  const schedule = () => { clearTimeout(timer); if (active && !RM && !document.hidden && cards.length > 1) timer = setTimeout(() => shift(1), 5500); };
  const shift = step => {
    if (fx || cards.length < 2) return;
    const dist = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
    if (step < 0) rail.prepend(rail.lastElementChild);
    const finish = () => { if (step > 0) rail.append(rail.firstElementChild); fx = null; indicators(); schedule(); };
    if (RM) return finish();
    fx = rail.animate([{ transform: `translateX(${step < 0 ? -dist : 0}px)` }, { transform: `translateX(${step < 0 ? 0 : -dist}px)` }], { duration: 650, easing: 'cubic-bezier(.35,0,.2,1)' });
    fx.onfinish = finish;
  };
  const jump = i => { if (fx) { fx.cancel(); fx = null; } rail.replaceChildren(...cards.slice(i), ...cards.slice(0, i)); indicators(); schedule(); };
  dots.forEach((b, i) => b.addEventListener('click', () => jump(i)));
  rail.addEventListener('pointerdown', e => { clearTimeout(timer); sx = e.clientX; sy = e.clientY; });
  rail.addEventListener('pointerup', e => {
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(e.clientY - sy)) shift(dx < 0 ? 1 : -1); else schedule();
  });
  document.addEventListener('visibilitychange', schedule);
  indicators();
  return { start() { active = true; jump(0); }, stop() { active = false; clearTimeout(timer); } };
}

/* ---------- Confetti on the offer screen (once) ---------- */
function celebrate(section) {
  $('.confetti', section)?.remove();
  if (RM || !section.animate) return;
  const layer = document.createElement('div'); layer.className = 'confetti'; layer.setAttribute('aria-hidden', 'true'); section.append(layer);
  const h = Math.min(section.offsetHeight, window.innerHeight) + 40, colors = ['#FFB98A', '#FFFFFF', '#FFD2B0', '#9CC9E8', '#F7F3EC', '#FF9D66'], R = Math.random;
  for (let i = 0; i < 36; i++) {
    const bit = document.createElement('i'), size = 5 + R() * 5, round = i % 5 === 0;
    bit.style.cssText = `position:absolute;top:-20px;left:${R() * 100}%;background:${colors[i % 6]};width:${size}px;height:${size * (round ? 1 : 1 + R() * 1.2)}px;border-radius:${round ? '50%' : '1.5px'}`;
    layer.append(bit);
    const phase = R() * 6.28, wind = R() * 80 - 40, spin = (R() - 0.5) * 1100, flutter = R() * 12 + 9;
    const keys = Array.from({ length: 41 }, (_, j) => {
      const t = j / 40, x = wind * t + 18 * Math.sin(phase + t * flutter * 0.5), y = h * (0.6 * t + 0.4 * t * t);
      return { transform: `translate3d(${x}px,${y}px,0) rotate(${phase * 57 + spin * t}deg) scaleX(${round ? 1 : 0.15 + 0.85 * Math.abs(Math.cos(t * flutter + phase))})`, opacity: Math.min(0.95, 6 * (1 - t)) };
    });
    bit.animate(keys, { duration: 2800 + R() * 1600, delay: R() * 900, fill: 'both', easing: 'linear' });
  }
  setTimeout(() => layer.remove(), 5600);
}

/* ---------- The story: one screen at a time ---------- */
function initStory(extra = {}) {
  applyConfig();
  const main = $('main'), header = $('header'), slides = $$('main > section'), back = $('#back'), skip = $('#skip'), prog = $('.progress');
  prog.innerHTML = slides.map(() => '<i></i>').join('');
  const bars = $$('i', prog), last = slides.length - 1;
  const ctrls = slides.map(s => {
    const list = [];
    const v = $('[data-visual]', s); if (v && VISUALS[v.dataset.visual]) list.push(VISUALS[v.dataset.visual](v));
    if (extra[s.id]) list.push(extra[s.id]());
    return list.filter(Boolean);
  });
  const rev = slides.findIndex(s => $('.rail', s)); if (rev > -1) { const c = initReviews(); if (c) ctrls[rev].push(c); }
  const cmp = slides.findIndex(s => $('#cmp', s)); if (cmp > -1) { const c = initCompare(); if (c) ctrls[cmp].push(c); }
  let index = -1, trail = [];

  /* Gentle auto-scroll when a screen is taller than the phone, so the button comes into view. Any touch stops it. */
  let raf = 0, reading = false, manual = RM;
  const room = () => Math.max(0, document.documentElement.scrollHeight - innerHeight);
  const stopReading = () => { reading = false; cancelAnimationFrame(raf); };
  const startReading = delay => {
    stopReading(); if (manual || room() <= 4) return;
    reading = true; let y = scrollY, t0 = performance.now() + delay;
    const speed = 38;
    const move = now => {
      if (!reading) return;
      if (now > t0) {
        if (!document.hidden) { y += (Math.min(now - t0, 50) * speed) / 1000; scrollTo(0, Math.min(y, room())); }
        t0 = now; if (y >= room()) return stopReading();
      }
      raf = requestAnimationFrame(move);
    };
    raf = requestAnimationFrame(move);
  };
  ['pointerdown', 'touchstart', 'wheel'].forEach(ev => addEventListener(ev, () => { manual = true; stopReading(); }, { passive: true }));
  addEventListener('keydown', e => { if (['ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown', ' ', 'Tab'].includes(e.key)) { manual = true; stopReading(); } });

  const fit = () => {
    const s = slides[index]; if (!s) return;
    main.style.setProperty('--hdr', header.offsetHeight + 'px');
    const top = $('.copy', s).offsetTop;
    s.style.setProperty('--copytop', top + 'px');
    s.style.setProperty('--photo', Math.min(s.offsetWidth * 1.5, top * 1.34) + 'px');
  };
  const go = (i, { remember = true, push = true, focus = true } = {}) => {
    if (i < 0 || i > last || i === index) return;
    if (index > -1) ctrls[index].forEach(c => c.stop());
    if (remember && index > -1) trail.push(index);
    index = i;
    slides.forEach((s, j) => { s.hidden = j !== i; });
    bars.forEach((b, j) => b.classList.toggle('on', j <= i));
    back.hidden = i === 0; skip.hidden = i === last;
    prog.setAttribute('aria-label', `Step ${i + 1} of ${slides.length}`);
    scrollTo(0, 0); fit();
    ctrls[i].forEach(c => c.start());
    if (i === last) celebrate(slides[i]);
    if (push) history.pushState({ i }, '', '#' + slides[i].id);
    if (focus) slides[i].focus({ preventScroll: true });
    manual = RM; startReading(3200);
  };
  const prev = () => { if (index > 0) go(trail.length ? trail.pop() : index - 1, { remember: false }); };
  back.addEventListener('click', () => { if (history.state && history.state.i !== undefined && trail.length) history.back(); else prev(); });
  skip.addEventListener('click', () => go(last));
  const fromHash = () => slides.findIndex(s => '#' + s.id === location.hash);
  addEventListener('popstate', e => {
    const i = e.state && Number.isInteger(e.state.i) ? e.state.i : Math.max(0, fromHash());
    if (trail.length && trail[trail.length - 1] === i) trail.pop();
    go(i, { remember: false, push: false });
  });
  addEventListener('hashchange', () => {
    const j = fromHash(); if (j < 0 || j === index) return;
    history.replaceState({ i: j }, '', location.hash); go(j, { push: false });
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const j = slides.findIndex(s => '#' + s.id === a.hash); if (j < 0) return;
    e.preventDefault(); go(j);
  });
  document.addEventListener('keydown', e => {
    if (e.target.closest('input, textarea, select, .rail, .dots, summary')) return;
    if (e.key === 'ArrowRight') go(index + 1);
    if (e.key === 'ArrowLeft') prev();
  });
  addEventListener('resize', fit);
  const startAt = Math.max(0, fromHash());
  history.replaceState({ i: startAt }, '', location.hash || '#' + slides[startAt].id);
  go(startAt, { push: false, focus: false });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  return { go };
}

/* ---------- Walt's test: Yes / No ---------- */
function initAsk() {
  const box = $('.ask'); if (!box) return;
  const res = $('.result', box);
  const answers = {
    yes: "Then they're not worn out. They're dirty. One wash will show you.",
    no: "Then it's time for a new pair. Wash the new ones in a bag from day one, so the drum never gets to them."
  };
  $$('.answer', box).forEach(b => b.addEventListener('click', () => {
    $$('.answer', box).forEach(o => o.setAttribute('aria-pressed', String(o === b)));
    res.innerHTML = `<p>${answers[b.dataset.answer]}</p>`;
  }));
}
