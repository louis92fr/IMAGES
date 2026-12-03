// Nav background on scroll
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  burger.classList.remove('open');
  navLinks.classList.remove('open');
}));

// Reveal on scroll + count-up stats
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    const n = e.target.querySelector('[data-count]');
    if (n) countUp(n);
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 3) * 90}ms`;
  io.observe(el);
});

function countUp(el) {
  const target = +el.dataset.count, suffix = el.dataset.suffix || '';
  const start = performance.now(), dur = 1400;
  const tick = now => {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// Collection filters
document.querySelectorAll('.filters button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filters button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.card').forEach(c => {
      c.classList.toggle('hide', f !== 'all' && !c.dataset.cat.split(' ').includes(f));
    });
  });
});

// Bag + toast
const toast = document.getElementById('toast');
const bagCount = document.getElementById('bagCount');
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}
document.querySelectorAll('.add:not(:disabled)').forEach(btn => {
  btn.addEventListener('click', () => {
    bagCount.textContent = +bagCount.textContent + 1;
    btn.textContent = 'In your bag';
    btn.disabled = true;
    showToast(`${btn.dataset.name} — added to bag`);
  });
});

// Newsletter
document.getElementById('nlForm').addEventListener('submit', e => {
  e.preventDefault();
  e.target.hidden = true;
  document.getElementById('nlOk').hidden = false;
});

// Drag-to-scroll lookbook rail
const rail = document.getElementById('rail');
let down = false, startX = 0, startScroll = 0;
rail.addEventListener('pointerdown', e => {
  if (e.pointerType !== 'mouse') return;
  down = true; startX = e.clientX; startScroll = rail.scrollLeft;
  rail.classList.add('dragging');
});
window.addEventListener('pointermove', e => {
  if (!down) return;
  rail.scrollLeft = startScroll - (e.clientX - startX);
});
window.addEventListener('pointerup', () => { down = false; rail.classList.remove('dragging'); });
