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
    const toggleMenu = (open, returnFocus = false) => {
      const isOpen = open !== undefined ? open : !mobileMenu.classList.contains('open');
      mobileMenu.classList.toggle('open', isOpen);
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';

      if (isOpen) {
        const firstLink = mobileMenu.querySelector('a');
        if (firstLink) firstLink.focus();
      } else if (returnFocus) {
        hamburger.focus();
      }
    };

    hamburger.addEventListener('click', () => toggleMenu());
    mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => toggleMenu(false, true)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) toggleMenu(false, true);
    });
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
  let storedTheme = null;
  try {
    storedTheme = localStorage.getItem('theme');
  } catch (_) {
    // Storage can be unavailable in restricted contexts; fall back to system preference.
  }
  const current = storedTheme || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');

  const apply = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch (_) {
      // Theme still applies for this page view.
    }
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
  initForms();
  initInteractions();
});
