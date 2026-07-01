import { initTyped }     from './typed.js';
import { initReveal }    from './animations.js';
import { initFilter }    from './projects.js';
import { initForm }      from './contact.js';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initMobileMenu();
  initReveal();
  initTyped();
  initFilter();
  initForm();
  initActiveNav();
  initSkillBars();
});

/* ── Theme ── */
function initTheme() {
  const btns = document.querySelectorAll('.theme-btn');
  const saved = localStorage.getItem('theme') || 'dark';
  apply(saved);
  btns.forEach(b => b.addEventListener('click', () => {
    const next = document.body.classList.contains('light') ? 'dark' : 'light';
    apply(next);
    localStorage.setItem('theme', next);
  }));
}
function apply(t) {
  document.body.classList.toggle('light', t === 'light');
  document.querySelectorAll('.theme-icon').forEach(el => el.textContent = t === 'light' ? '🌙' : '☀️');
}

/* ── Navbar scroll ── */
function initNavbar() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 20), { passive:true });
}

/* ── Mobile menu ── */
function initMobileMenu() {
  const burger = document.getElementById('hamburger');
  const menu   = document.getElementById('mobileMenu');
  if (!burger || !menu) return;
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.classList.toggle('open', open);
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    burger.classList.remove('open');
  }));
}

/* ── Skill bars ── */
function initSkillBars() {
  const fills = document.querySelectorAll('.bar-fill');
  if (!fills.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.style.width = e.target.dataset.w + '%'; obs.unobserve(e.target); } });
  }, { threshold: 0.3 });
  fills.forEach(f => obs.observe(f));
}

/* ── Active nav on scroll ── */
function initActiveNav() {
  const secs  = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a[href*="#"]');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting)
        links.forEach(a => a.classList.toggle('active', a.getAttribute('href').endsWith('#' + e.target.id)));
    });
  }, { threshold: 0.4 });
  secs.forEach(s => obs.observe(s));
}