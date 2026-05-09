// ============================
// NOIR EDITORIAL — MAIN JS
// Arya Pandey Portfolio
// ============================

// --- Custom Cursor ---
const cursor = document.createElement('div');
const cursorRing = document.createElement('div');
cursor.className = 'cursor';
cursorRing.className = 'cursor-ring';
document.body.append(cursor, cursorRing);

let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
function animateCursor() {
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  cursorRing.style.left = rx + 'px';
  cursorRing.style.top = ry + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();
document.querySelectorAll('a, button, .project-card, .cert-card, .contact-link-card').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.classList.add('hovering'); cursorRing.classList.add('hovering'); });
  el.addEventListener('mouseleave', () => { cursor.classList.remove('hovering'); cursorRing.classList.remove('hovering'); });
});

// --- Scroll Reveal ---
const revealEls = document.querySelectorAll('.reveal-up');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); observer.unobserve(e.target); } });
}, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });
revealEls.forEach(el => observer.observe(el));
// Immediately reveal anything already in viewport
setTimeout(() => {
  revealEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) el.classList.add('revealed');
  });
}, 50);

// --- Nav scroll ---
const nav = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 50 ? 'rgba(0,0,0,0.92)' : 'rgba(0,0,0,0.7)';
});

// --- Mobile menu ---
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const spans = menuToggle.querySelectorAll('span');
    spans[0].style.transform = mobileMenu.classList.contains('open') ? 'rotate(45deg) translate(4px, 4px)' : '';
    spans[1].style.transform = mobileMenu.classList.contains('open') ? 'rotate(-45deg) translate(4px, -4px)' : '';
  });
}

// --- Animate algo bars on scroll ---
document.querySelectorAll('.bar').forEach(bar => {
  const targetH = bar.style.getPropertyValue('--h');
  bar.style.setProperty('--h', '0%');
  const barObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        setTimeout(() => { bar.style.setProperty('--h', targetH); }, Math.random() * 300);
        barObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });
  barObserver.observe(bar);
});

// --- Contact form ---
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.btn-solid');
    btn.textContent = 'Sent! ✓';
    btn.style.background = '#1a1a1a';
    btn.style.color = '#f5f5f7';
    setTimeout(() => { btn.textContent = 'Send Message'; btn.style.background = ''; btn.style.color = ''; form.reset(); }, 3000);
  });
}

// --- Staggered hero text entrance ---
document.querySelectorAll('.hero-line').forEach((line, i) => {
  line.style.transitionDelay = (i * 0.12 + 0.1) + 's';
});
setTimeout(() => {
  document.querySelectorAll('.hero .reveal-up').forEach(el => el.classList.add('revealed'));
}, 100);
