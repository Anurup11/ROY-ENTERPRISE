/* ── NAVBAR SCROLL ─────────────────────── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 70);
}, { passive: true });

/* ── HAMBURGER / DRAWER ────────────────── */
const ham    = document.getElementById('ham');
const drawer = document.getElementById('drawer');
const scrim  = document.getElementById('scrim');

function toggleDrawer(force) {
  const open = force !== undefined ? force : !drawer.classList.contains('open');
  drawer.classList.toggle('open', open);
  ham.classList.toggle('open', open);
  scrim.classList.toggle('on', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

ham.addEventListener('click', () => toggleDrawer());
scrim.addEventListener('click', () => toggleDrawer(false));
document.querySelectorAll('.dl').forEach(a => a.addEventListener('click', () => toggleDrawer(false)));

/* ── SMOOTH SCROLL ─────────────────────── */
function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

/* ── INTERSECTION OBSERVER ─────────────── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('on');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

document.querySelectorAll('.fu, .fi').forEach(el => observer.observe(el));

/* ── CONTACT FORM ──────────────────────── */
function handleForm(e) {
  e.preventDefault();
  const btn = document.getElementById('fsbtn');
  btn.textContent = 'Message Sent ✓';
  btn.style.background = 'var(--brown)';
  btn.style.color = 'var(--ivory)';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Send Message →';
    btn.style.background = '';
    btn.style.color = '';
    btn.disabled = false;
    e.target.reset();
  }, 3500);
}

/* ── HERO PARALLAX (THROTTLED WITH RAF) ── */
const heroBg = document.querySelector('.hero-bg img');
let ticking = false;

window.addEventListener('scroll', () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      const top = window.scrollY;
      if (top < window.innerHeight) {
        heroBg.style.transform = `translate3d(0, ${top * 0.28}px, 0)`;
      }
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });
