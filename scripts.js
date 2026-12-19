'use strict';

/**
 * Eric Obuka | Portfolio Core Logic
 * Clean, modular, and DRY implementation.
 */

const CONTACT_EMAIL = 'Erickobuka@gmail.com';

// ── UTILITIES ─────────────────────────────────────────────────────────────
const utils = {
  getTheme: () => document.documentElement.getAttribute('data-theme') || 'dark',
  isMobile: () => window.matchMedia('(max-width: 992px)').matches,
  reducedMotion: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
};

// ── NAVIGATION & UI ───────────────────────────────────────────────────────
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 20);

    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= (sec.offsetTop - 120)) current = sec.id;
    });
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        link.classList.toggle('active', href === `#${current}`);
      }
    });
  }, { passive: true });

  if (hamburger && mobileMenu) {
    const toggleMenu = (open) => {
      const isOpen = open !== undefined ? open : !mobileMenu.classList.contains('open');
      mobileMenu.classList.toggle('open', isOpen);
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    hamburger.addEventListener('click', () => toggleMenu());
    mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => toggleMenu(false)));
  }

  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor || anchor.getAttribute('href') === '#') return;

    const target = document.getElementById(anchor.getAttribute('href').slice(1));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: utils.reducedMotion() ? 'auto' : 'smooth' });
      if (!utils.isMobile()) history.replaceState(null, '', anchor.getAttribute('href'));
    }
  });
}

// ── HERO EFFECTS ──────────────────────────────────────────────────────────
function initHeroEffects() {
  const hero = document.getElementById('hero');
  const typewriterEl = document.getElementById('typewriter');
  if (!hero || !typewriterEl || utils.reducedMotion()) return;

  if (typewriterEl) {
    typewriterEl.textContent = '';
    const phrases = [
      'Full-Stack Engineer', 'Product Owner', 'React & TypeScript',
      'Secure APIs', 'CI/CD & Performance'
    ];

    let pIdx = 0, cIdx = 0, deleting = false;
    const type = () => {
      const phrase = phrases[pIdx];
      cIdx = deleting ? cIdx - 1 : cIdx + 1;
      typewriterEl.textContent = phrase.slice(0, cIdx);

      let delay = deleting ? 40 : 80;
      if (!deleting && cIdx === phrase.length) { deleting = true; delay = 1600; }
      else if (deleting && cIdx === 0) { deleting = false; pIdx = (pIdx + 1) % phrases.length; delay = 400; }
      setTimeout(type, delay);
    };
    type();
  }

}

// ── FORMS ─────────────────────────────────────────────────────────────────
function initForms() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-status');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const subject = String(data.get('subject') || '').trim() || 'Portfolio enquiry';
    const message = String(data.get('message') || '').trim();

    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    if (feedback) {
      feedback.textContent = 'Your email app should open with the message ready to send.';
      feedback.style.display = 'block';
      feedback.style.color = 'var(--clr-pri)';
    }
  });
}

// ── THEME ─────────────────────────────────────────────────────────────────
function initTheme() {
  const btn = document.getElementById('theme-toggle');
  const current = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

  const apply = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  };

  apply(current);
  if (btn) btn.addEventListener('click', () => apply(utils.getTheme() === 'dark' ? 'light' : 'dark'));
}

// ── INTERACTIVE ELEMENTS ──────────────────────────────────────────────────
function initInteractions() {
  const bttBtn = document.createElement('button');
  bttBtn.id = 'back-to-top';
  bttBtn.innerHTML = '<i class="ph ph-arrow-up" aria-hidden="true"></i>';
  bttBtn.setAttribute('aria-label', 'Back to top');
  document.body.appendChild(bttBtn);

  window.addEventListener('scroll', () => bttBtn.classList.toggle('visible', window.scrollY > 500), { passive: true });
  bttBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: utils.reducedMotion() ? 'auto' : 'smooth' }));
}

// ── INITIALIZATION ────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initHeroEffects();
  initForms();
  initInteractions();
});
