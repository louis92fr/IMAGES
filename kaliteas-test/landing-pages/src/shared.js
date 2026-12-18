/* ---------- Shared code for both Kaliteas concept pages ---------- */
const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const ROOT = document.documentElement;
if (RM) ROOT.classList.add('rm');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const filled = v => v !== undefined && v !== null && String(v).trim() !== '';
const ph = t => `<mark class="ph">[${esc(t)}]</mark>`;
const show = (v, t) => (filled(v) ? esc(v) : ph(t));
const lerp = (a, b, p) => a + (b - a) * p;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const easeOut = p => 1 - Math.pow(1 - p, 3);
const easeIn = p => p * p * p;
const easeInOut = p => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const easeOutBack = p => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); };

/* Plays once when at least 40% of the element (or 40% of the screen) is visible. */
function seen(e) {
  return e.isIntersecting && (e.intersectionRatio >= 0.4 || e.intersectionRect.height >= window.innerHeight * 0.4);
}
function onSeen(el, fn) {
  if (!el) return;
  const io = new IntersectionObserver(es => {
    es.forEach(e => { if (seen(e)) { io.disconnect(); fn(el); } });
  }, { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] });
  io.observe(el);
}
/* Marks a figure as off screen, which pauses its CSS animations. */
function watch(el, fn) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    el.classList.toggle('offscreen', !e.isIntersecting);
    if (fn) fn(e.isIntersecting);
  }), { threshold: 0 });
  io.observe(el);
}
/* A tiny clock that only runs while its figure is on screen and the tab is visible. */
function Timeline(el) {
  let visible = true, events = [], i = 0, t = 0, last = 0, running = false;
  watch(el, v => { visible = v; });
  function tick(now) {
    if (!running) return;
    const dt = Math.min(now - last, 50); last = now;
    if (visible && !document.hidden) t += dt;
    while (i < events.length && events[i].ms <= t) events[i++].fn();
    if (i < events.length) requestAnimationFrame(tick); else running = false;
  }
  return {
    play(list) { events = list.slice().sort((a, b) => a.ms - b.ms); i = 0; t = 0; running = true; last = performance.now(); requestAnimationFrame(tick); },
    stop() { running = false; }
  };
}
/* Restart a CSS animation by toggling a class. */
function restart(el, cls) { el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls); }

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
  const rows = [[56, 46, 160], [64, 34, 192], [72, 28, 214]];
  rows.forEach(([y, a, b], r) => { for (let x = a + (r % 2) * 6; x <= b; x += 12) s += `<circle cx="${x}" cy="${y}" r="1.7" fill="${dot}"/>`; });
  [[137, 33], [149, 42], [161, 49], [173, 55], [185, 59]].forEach(([x, y]) => {
    s += `<path d="M${x + 5} ${y - 8} L${x - 5} ${y + 7}" stroke="${lace}" stroke-width="2.4" stroke-linecap="round"/>`;
  });
  s += `<path d="M22 44 C24 38 28 34 33 32" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" opacity=".5"/>`;
  if (dirty) {
    s += `<ellipse cx="206" cy="74" rx="18" ry="6" fill="#9C8E7E" opacity=".35"/><ellipse cx="120" cy="70" rx="14" ry="5" fill="#9C8E7E" opacity=".25"/><ellipse cx="60" cy="60" rx="10" ry="6" fill="#9C8E7E" opacity=".22"/>`;
  }
  s += `<path class="toegap" d="M206 80 L234 80 L231 74 Z" fill="${INK}" opacity="${(o.lift || 0) / 3}"/>`;
  return s + `</g>`;
}
/* A padded, quilted pouch centered on 0,0. */
function bag(w, h, o = {}) {
  const x = -w / 2, y = -h / 2, r = Math.min(w, h) * 0.3;
  let s = `<g class="bag">`;
  s += `<rect class="bagfill" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
  for (let i = 1; i < 4; i++) {
    const qx = x + (w * i) / 4;
    s += `<path d="M${qx} ${y + 6} C${qx - 8} ${y + h * 0.35} ${qx + 8} ${y + h * 0.65} ${qx} ${y + h - 6}" fill="none" class="bagline" stroke-width="2"/>`;
  }
  if (!o.noZip) {
    s += `<path d="M${x + r * 0.7} ${y + 9} L${x + w - r * 0.7} ${y + 9}" stroke="#C9C9CF" stroke-width="2.5" stroke-dasharray="3 3"/>`;
    s += `<rect x="${x + w - r * 0.7 - 4}" y="${y + 4}" width="10" height="14" rx="3" fill="#D4D4D8"/>`;
  }
  if (o.shoeIcon) s += `<g transform="translate(${-w * 0.27} ${-h * 0.12}) scale(${(w * 0.54) / 240})" opacity=".9"><path d="M14 78 C9 86 10 99 22 104 C62 113 150 113 196 105 C214 101 228 93 235 82 L234 80 C232 74 220 68 200 64 C170 56 140 40 127 24 C124 18 116 18 112 22 C104 30 96 40 84 42 C74 44 66 40 58 34 C48 28 34 28 26 34 C16 44 14 60 18 80 Z" fill="#fff" opacity=".85"/></g>`;
  return s + `</g>`;
}
const ICONS = {
  arrows: `<svg viewBox="0 0 30 30" aria-hidden="true"><path d="M11 9 L5 15 L11 21 M19 9 L25 15 L19 21" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  fibers: `<svg viewBox="0 0 24 24" aria-hidden="true"><g stroke="#C2410C" stroke-width="2" stroke-linecap="round"><path d="M4 20c1-5 1-9 0-14"/><path d="M9 20c1-5 1-9 0-14"/><path d="M14 20c1-5 1-9 0-14"/><path d="M19 20c1-5 1-9 0-14"/></g></svg>`,
  pad: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="6" fill="none" stroke="#C2410C" stroke-width="2"/><path d="M9 6v12M15 6v12" stroke="#C2410C" stroke-width="1.6"/></svg>`,
  one: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 15c0 2 1 3 3 3h13c1.5 0 2-1 2-2l-4-2-4-5-2 1-2 2-3-3c-2 0-3 3-3 6z" fill="none" stroke="#C2410C" stroke-width="2" stroke-linejoin="round"/></svg>`,
  arrow: `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`
};

/* ---------- CONFIG → page ---------- */
function applyConfig() {
  ROOT.style.setProperty('--bag', CONFIG.bagColor || '#3F3F46');
  $$('[data-cfg]').forEach(el => { el.innerHTML = show(CONFIG[el.dataset.cfg], el.dataset.ph || 'TO FILL IN'); });
  const logo = $('.site .logo');
  if (logo) logo.innerHTML = filled(CONFIG.images && CONFIG.images.logo) ? `<img src="${esc(CONFIG.images.logo)}" alt="Kaliteas">` : `<span class="wordmark">Kaliteas</span>`;
  const home = filled(CONFIG.checkoutUrl) ? CONFIG.checkoutUrl : 'https://kaliteas.com';
  $$('a[data-cta]').forEach(a => { a.href = home; });
  renderReviews(); renderBundles(home);
}
function renderReviews() {
  const box = $('[data-reviews]'); if (!box) return;
  const rs = $('[data-rating]'); if (rs) rs.innerHTML = show(CONFIG.ratingSummary, "KALITEAS'S REAL STAR RATING AND REVIEW COUNT");
  box.innerHTML = (CONFIG.reviews || []).slice(0, 3).map(r => {
    const stars = Number(r.stars) > 0 ? `<div class="stars" aria-label="${Number(r.stars)} out of 5 stars">${'★'.repeat(Math.round(Number(r.stars)))}</div>` : '';
    return `<article class="review rv">${stars}<p>${filled(r.text) ? '“' + esc(r.text) + '”' : ph('REAL CUSTOMER REVIEW, WORD FOR WORD')}</p>
      <p class="who">${show(r.name, 'NAME AS KALITEAS SHOWS IT')}${filled(r.detail) ? ' · ' + esc(r.detail) : ''}</p></article>`;
  }).join('');
}
function renderBundles(home) {
  const box = $('[data-bundles]'); if (!box) return;
  const list = CONFIG.bundles || [];
  box.innerHTML = list.map((b, i) => `<label class="bundle">
      <input type="radio" name="bundle" value="${i}">
      <span class="tick" aria-hidden="true"><svg viewBox="0 0 18 18"><path d="M4 9.5l3.2 3.2L14 6"/></svg></span>
      <span class="name">${show(b.label, 'BUNDLE NAME')}<span class="contents">${show(b.contents, "WHAT'S IN THIS BUNDLE")}</span></span>
      <span class="price">${show(b.price, 'PRICE')}</span>
    </label>`).join('');
  const cta = $('a[data-cta="bundle"]');
  const pick = i => {
    $$('.bundle', box).forEach((l, j) => { l.classList.toggle('sel', j === i); $('input', l).checked = j === i; });
    const b = list[i] || {};
    if (cta) cta.href = filled(b.url) ? b.url : home;
  };
  $$('input', box).forEach(inp => inp.addEventListener('change', () => pick(Number(inp.value))));
  pick(clamp(Number(CONFIG.defaultBundle) || 0, 0, Math.max(0, list.length - 1)));
}

/* ---------- Scroll reveal ---------- */
function initReveal() {
  ROOT.classList.add('js');
  const els = $$('.rv');
  if (RM) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  els.forEach(e => io.observe(e));
}

/* ---------- Before/after slider ---------- */
function initSlider(el) {
  const before = $('.ba-before', el), line = $('.ba-line', el), handle = $('.ba-handle', el), hint = $('.ba-hint', el);
  let p = 50, touched = false, dragging = false;
  const set = v => {
    p = clamp(v, 0, 100);
    before.style.clipPath = `inset(0 ${100 - p}% 0 0)`;
    line.style.left = handle.style.left = p + '%';
    handle.setAttribute('aria-valuenow', Math.round(p));
    handle.setAttribute('aria-valuetext', `${Math.round(p)}% before, ${100 - Math.round(p)}% after`);
  };
  const touch = () => { if (!touched) { touched = true; hint.classList.add('gone'); } };
  const fromX = x => { const r = el.getBoundingClientRect(); set(((x - r.left) / r.width) * 100); };
  el.addEventListener('pointerdown', e => { dragging = true; touch(); el.setPointerCapture(e.pointerId); fromX(e.clientX); });
  el.addEventListener('pointermove', e => { if (dragging) fromX(e.clientX); });
  ['pointerup', 'pointercancel'].forEach(t => el.addEventListener(t, () => { dragging = false; }));
  handle.addEventListener('keydown', e => {
    const k = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }[e.key];
    if (k !== undefined) { set(p + k); touch(); e.preventDefault(); }
    if (e.key === 'Home') { set(0); touch(); e.preventDefault(); }
    if (e.key === 'End') { set(100); touch(); e.preventDefault(); }
  });
  // Photos: CONFIG.images, else the before/after photo from Kaliteas's own ad, else drawings.
  const imgs = (CONFIG.images || {}), photos = window.AD_PHOTOS || {};
  [['before', $('.ba-before', el)], ['after', $('.ba-after', el)]].forEach(([k, layer]) => {
    const src = filled(imgs[k]) ? imgs[k] : photos[k];
    const draw = () => { layer.innerHTML = `<svg viewBox="0 0 240 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="240" height="300" fill="${k === 'before' ? '#E9E4DC' : '#F4F2EE'}"/><g transform="translate(0 80)">${shoe({ dirty: k === 'before' })}</g></svg>`; };
    if (!src) return draw();
    const img = new Image(); img.alt = ''; img.decoding = 'async'; img.onerror = draw; img.src = src; layer.innerHTML = ''; layer.appendChild(img);
  });
  set(50);
  if (RM) { hint.classList.add('gone'); return; }
  onSeen(el, () => {
    const keys = [[0, 50], [500, 70], [1100, 30], [1600, 50]];
    const t0 = performance.now();
    const step = now => {
      if (touched) return;
      const t = Math.max(0, now - t0);
      const k = keys.findIndex(([ms]) => ms > t);
      if (k === -1) return set(50);
      if (k === 0) return requestAnimationFrame(step);
      const [a, va] = keys[k - 1], [b, vb] = keys[k];
      set(lerp(va, vb, easeInOut((t - a) / (b - a))));
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

/* ---------- The drum, without and with the bag ---------- */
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
  return `<svg viewBox="0 0 320 320" role="img" aria-label="${esc(o.label || '')}">
    <g class="drum-shake">
      <circle cx="160" cy="160" r="156" fill="#ECE9E4" stroke="#A8A29E" stroke-width="3"/>
      <circle cx="160" cy="160" r="141" fill="#F7F6F3" stroke="#A8A29E" stroke-width="2.5"/>
      <g class="drum-rot">${holes}${paddles}</g>
      <g class="mover" transform="translate(${st.x} ${st.y}) rotate(${st.rot})"><g class="d-shoe">${shoeG}</g>${bagG}</g>
      <text class="thunk" x="0" y="0" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="30" fill="${INK}" opacity="${o.thunk ? 1 : 0}" transform="translate(196 176) rotate(-8)">THUNK</text>
    </g></svg>`;
}
function drumStatic(mode, caption, label) {
  const [x, y] = clockPos(135);
  const state = { x, y, rot: -45 };
  const svg = mode === 'with' ? drumMarkup({ mode: 'with', state, label }) : drumMarkup({ mode: 'without', state, dent: 3, lift: 3, thunk: true, label });
  return `<figure>${svg}<figcaption>${esc(caption)}</figcaption></figure>`;
}
function initDrum(fig, cap) {
  const anim = $('.drum-anim', fig), statics = $('.static-pair', fig);
  statics.innerHTML = drumStatic('without', cap.without, 'A shoe hitting the drum wall with a thunk. Its heel is caved in.') + drumStatic('with', cap.with, 'The same shoe inside a padded bag against the drum wall, undamaged.');
  if (RM) return;
  anim.innerHTML = drumMarkup({ label: 'Animation: a shoe tumbling in a washing machine drum, first on its own, then inside a padded bag.' });
  const svg = $('svg', anim), rot = $('.drum-rot', svg), mover = $('.mover', svg), bagG = $('.d-bag', svg),
    shakeG = $('.drum-shake', svg), thunk = $('.thunk', svg), upper = $('.upper', svg), toegap = $('.toegap', svg),
    shoeWrap = $('.d-shoe', svg), capEl = $('.fig-caption', fig), replay = $('.replay', fig), btns = $$('.seg button', fig);
  let mode = 'without', auto = true, phase = 'idle', t = 0, gap = 0, rotA = 0, hits = 0, impactAt = -1, visible = true, last = 0, raf = 0;
  watch(fig, v => { visible = v; });
  const setMode = m => {
    mode = m; hits = 0; t = 0; impactAt = -1;
    btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === m)));
    bagG.style.display = m === 'with' ? 'inline' : 'none';
    upper.setAttribute('d', upperPath(0)); toegap.setAttribute('opacity', 0);
    bagG.setAttribute('transform', '');
    capEl.classList.remove('show'); capEl.textContent = '';
  };
  const place = (x, y, r) => mover.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)})`);
  const frame = () => {
    const H = DRUM.H, u = t % H, n = Math.floor(t / H);
    if (u < 700) { const p = easeOut(u / 700), th = lerp(180, 300, p); const [x, y] = clockPos(th); place(x, y, th - 180); }
    else if (u < 1150) {
      const p = easeIn((u - 700) / 450), [x0, y0] = clockPos(300), [x1, y1] = clockPos(135), cx = 178, cy = 92;
      const x = (1 - p) * (1 - p) * x0 + 2 * (1 - p) * p * cx + p * p * x1, y = (1 - p) * (1 - p) * y0 + 2 * (1 - p) * p * cy + p * p * y1;
      place(x, y, lerp(120, 315, p));
    } else {
      if (impactAt !== n) { impactAt = n; hits = n + 1; onImpact(); }
      const p = easeInOut((u - 1150) / 350), th = lerp(135, 180, p); const [x, y] = clockPos(th); place(x, y, lerp(315, 360, p));
    }
  };
  let impactT = -9999;
  const onImpact = () => {
    impactT = performance.now();
    if (mode === 'without') { upper.setAttribute('d', upperPath(hits)); toegap.setAttribute('opacity', hits / 3); }
  };
  const effects = now => {
    const d = now - impactT;
    if (mode === 'without') {
      const s = d < 120 ? Math.sin(d / 12) * 3 * (1 - d / 120) : 0;
      shakeG.setAttribute('transform', `translate(${s.toFixed(2)} 0)`);
      const sc = d < 120 ? lerp(0.6, 1, d / 120) : 1, op = d < 120 ? 1 : d < 520 ? 1 - (d - 120) / 400 : 0;
      thunk.setAttribute('opacity', op.toFixed(2));
      thunk.setAttribute('transform', `translate(196 176) rotate(-8) scale(${sc.toFixed(2)})`);
      bagG.setAttribute('transform', '');
    } else {
      shakeG.setAttribute('transform', ''); thunk.setAttribute('opacity', 0);
      if (d < 300) { const p = easeOutBack(d / 300); bagG.setAttribute('transform', `scale(${lerp(1.1, 1, p).toFixed(3)} ${lerp(0.9, 1, p).toFixed(3)})`); }
      else bagG.setAttribute('transform', '');
    }
  };
  const loop = now => {
    const dt = Math.min(now - last, 50); last = now;
    if (visible && !document.hidden) {
      rotA = (rotA + dt * 0.05) % 360; rot.setAttribute('transform', `rotate(${rotA.toFixed(1)} 160 160)`);
      if (phase === 'play') {
        t += dt;
        if (t >= DRUM.H * 3) {
          t = DRUM.H * 3 - 1; frame();
          capEl.textContent = mode === 'with' ? cap.with : cap.without; capEl.classList.add('show');
          if (auto && mode === 'without') { phase = 'gap'; gap = 0; } else { phase = 'done'; replay.classList.add('show'); }
        } else frame();
      } else if (phase === 'gap') {
        gap += dt; if (gap >= 1000) { setMode('with'); phase = 'play'; }
      }
      effects(now);
    }
    if (phase !== 'done') raf = requestAnimationFrame(loop);
  };
  const run = (m, isAuto) => {
    cancelAnimationFrame(raf); auto = isAuto; setMode(m); phase = 'play'; replay.classList.remove('show');
    last = performance.now(); raf = requestAnimationFrame(loop);
  };
  btns.forEach(b => b.addEventListener('click', () => run(b.dataset.mode, false)));
  replay.addEventListener('click', () => run('without', true));
  setMode('without');
  onSeen(fig, () => run('without', true));
}

/* ---------- Three steps ---------- */
function stepArt(n) {
  if (n === 1) return `<svg viewBox="0 0 96 96" aria-hidden="true"><g class="s1-shoe"><g transform="translate(14 18) scale(.28)">${shoe()}</g></g>
    <path d="M12 52 L84 52 L80 80 Q78 88 70 88 L26 88 Q18 88 16 80 Z" class="bagfill"/><path d="M12 52 L84 52" stroke="#D4D4D8" stroke-width="3"/></svg>`;
  if (n === 2) return `<svg viewBox="0 0 96 96" aria-hidden="true"><g transform="translate(48 56)">${bag(76, 52, { noZip: true })}</g>
    <path class="s2-zip" d="M22 39 L74 39" stroke="#FAFAF9" stroke-width="3" stroke-linecap="round"/><rect class="s2-pull" x="16" y="33" width="9" height="13" rx="3" fill="#F5F5F4" stroke="${INK}" stroke-width="1.5"/></svg>`;
  return `<svg viewBox="0 0 96 96" aria-hidden="true"><rect x="16" y="12" width="64" height="74" rx="10" fill="#fff" stroke="${INK}" stroke-width="2.5"/>
    <circle cx="27" cy="22" r="3" fill="${INK}"/><circle cx="48" cy="54" r="22" fill="#EEF2F7" stroke="${INK}" stroke-width="2.5"/>
    <g class="s3-drum"><g transform="translate(48 60)">${bag(22, 14)}</g><circle cx="48" cy="54" r="3" fill="#A8A29E"/></g></svg>`;
}
function initSteps() {
  $$('[data-step]').forEach(li => {
    const art = $('.art', li); art.innerHTML = stepArt(Number(li.dataset.step));
    if (RM) { li.classList.add('play'); return; }
    onSeen(li, () => li.classList.add('play'));
  });
}

/* ---------- Guarantee seal ---------- */
function initSeal() {
  const s = $('.seal'); if (!s) return;
  s.innerHTML = `<defs><path id="sealPath" d="M75 75 m-53 0 a53 53 0 1 1 106 0 a53 53 0 1 1 -106 0"/></defs>
    <circle cx="75" cy="75" r="64" fill="#FFF4EC"/><circle class="ring" cx="75" cy="75" r="70"/>
    <text><textPath href="#sealPath" textLength="326" lengthAdjust="spacing">60-DAY MONEY-BACK GUARANTEE ·</textPath></text>
    <path class="chk" d="M56 76 L69 89 L95 61"/>`;
  if (RM) return s.classList.add('in');
  onSeen(s, () => s.classList.add('in'));
}

/* ---------- FAQ ---------- */
function initFaq() {
  $$('.faq-q').forEach(b => b.addEventListener('click', () => b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true'))));
}

/* ---------- Sticky buy bar (phones) ---------- */
function initSticky() {
  const bar = $('.sticky'), heroCta = $('#hero-cta'), hide = $$('[data-hide-sticky]');
  if (!bar || !heroCta) return;
  let past = false; const hiding = new Set();
  const upd = () => { const on = past && hiding.size === 0; bar.classList.toggle('show', on); bar.setAttribute('aria-hidden', String(!on)); $$('a', bar).forEach(a => { a.tabIndex = on ? 0 : -1; }); };
  new IntersectionObserver(es => es.forEach(e => { past = !e.isIntersecting && e.boundingClientRect.top < 0; upd(); })).observe(heroCta);
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) hiding.add(e.target); else hiding.delete(e.target); upd(); }));
  hide.forEach(h => io.observe(h));
  upd();
}

/* ---------- Mini helpers used by both pages ---------- */
function fillIcons() { $$('[data-icon]').forEach(el => { el.innerHTML = ICONS[el.dataset.icon] || ''; }); }
function initCommon() {
  applyConfig(); fillIcons(); initReveal();
  $$('[data-ba]').forEach(initSlider);
  initSteps(); initSeal(); initFaq(); initSticky();
}
