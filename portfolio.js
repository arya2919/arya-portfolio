/* ============================================
   ARYA PANDEY — Portfolio JS
   Custom cursor · Tabs · Scroll reveal · Nav
   ============================================ */

// ── Custom cursor ──────────────────────────
const cur     = document.createElement('div');
const curRing = document.createElement('div');
cur.className     = 'cur';
curRing.className = 'cur-ring';
document.body.append(cur, curRing);

let mx = window.innerWidth / 2, my = window.innerHeight / 2;
let rx = mx, ry = my;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

(function loop() {
  cur.style.left = mx + 'px';
  cur.style.top  = my + 'px';
  rx += (mx - rx) * 0.1;
  ry += (my - ry) * 0.1;
  curRing.style.left = rx + 'px';
  curRing.style.top  = ry + 'px';
  requestAnimationFrame(loop);
})();

document.querySelectorAll('a, button, .client-item, .connect-item, .cert-item, .testi-item').forEach(el => {
  el.addEventListener('mouseenter', () => { cur.classList.add('big'); curRing.classList.add('big'); });
  el.addEventListener('mouseleave', () => { cur.classList.remove('big'); curRing.classList.remove('big'); });
});

// ── Mobile nav ────────────────────────────
const burger    = document.getElementById('burger');
const mobileNav = document.getElementById('mobileNav');

burger.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  const spans = burger.querySelectorAll('span');
  spans[0].style.transform = open ? 'rotate(45deg) translate(4px, 4px)'  : '';
  spans[1].style.transform = open ? 'rotate(-45deg) translate(4px, -4px)' : '';
});

function closeMobile() {
  mobileNav.classList.remove('open');
  burger.querySelectorAll('span').forEach(s => s.style.transform = '');
}

// Nav shrink on scroll
const nav = document.getElementById('site-nav');
window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 40
    ? 'rgba(13,13,13,0.95)'
    : 'rgba(13,13,13,0.75)';
}, { passive: true });

// ── Tab system ────────────────────────────
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + tab).classList.add('active');
  });
});

// ── Scroll reveal ─────────────────────────
const io = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      // stagger siblings
      const siblings = e.target.parentElement.querySelectorAll('.reveal');
      siblings.forEach((el, idx) => {
        if (!el.classList.contains('in')) {
          setTimeout(() => el.classList.add('in'), idx * 80);
        }
      });
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Immediately reveal items already in viewport
requestAnimationFrame(() => {
  document.querySelectorAll('.reveal').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight) {
      el.classList.add('in');
    }
  });
});

// ── Active nav link on scroll ──────────────
const sections = document.querySelectorAll('[id]');
const navLinks  = document.querySelectorAll('.nl');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(nl => {
    nl.classList.toggle('active', nl.getAttribute('href') === '#' + current);
  });
}, { passive: true });

// ── Motto letters animate on scroll ────────
const mottoWords = document.querySelectorAll('.motto-word, .motto-accent');
mottoWords.forEach((w, i) => {
  w.style.opacity    = '0';
  w.style.transform  = 'translateY(20px)';
  w.style.transition = `opacity .7s .${i * 12}s, transform .7s .${i * 12}s`;
});

const mottoObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      mottoWords.forEach(w => {
        w.style.opacity   = '1';
        w.style.transform = 'none';
      });
      mottoObs.disconnect();
    }
  });
}, { threshold: 0.3 });

const mottoSection = document.querySelector('.motto-section');
if (mottoSection) mottoObs.observe(mottoSection);
