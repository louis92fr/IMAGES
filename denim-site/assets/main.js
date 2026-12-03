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

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 3) * 90}ms`;
  io.observe(el);
});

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
