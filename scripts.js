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
  if (!hero || utils.reducedMotion()) return;

  if (typewriterEl) {
    const phrases = [
      'Web Developer', 'Full-Stack Engineer', 'Frontend & Backend',
      'Performance Focused', 'Clean Code Advocate'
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

  for (let i = 0; i < 15; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 2;
    p.style.cssText = `width:${size}px; height:${size}px; left:${Math.random()*100}%; bottom:${Math.random()*60}%;
      background:var(--clr-pri); opacity:${Math.random()*0.3 + 0.1};
      animation: float ${Math.random()*6+6}s infinite linear; animation-delay:${Math.random()*5}s;`;
    hero.appendChild(p);
  }
}

// ── LIVE GITHUB STATS (with offline fallback) ─────────────────────────────
function initGithubStats() {
  const reposEl = document.getElementById('stat-repos');
  const followersEl = document.getElementById('stat-followers');
  if (!reposEl && !followersEl) return;

  // Real values from the account at build time; replaced by the API when available.
  const fallback = { repos: 16, followers: 8 };
  reposEl.textContent = String(fallback.repos);
  followersEl.textContent = String(fallback.followers);

  fetch('https://api.github.com/users/ErickBuka')
    .then(r => { if (!r.ok) throw new Error('GitHub unavailable'); return r.json(); })
    .then(data => {
      if (Number.isFinite(data.public_repos)) reposEl.textContent = String(data.public_repos);
      if (Number.isFinite(data.followers)) followersEl.textContent = String(data.followers);
    })
    .catch(() => { /* fallback values stay visible */ });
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
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  if (!utils.reducedMotion()) {
    document.querySelectorAll('.skill-card, .project-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--tilt-x', `${-(e.clientY - r.top - r.height/2) / (r.height/2) * 6}deg`);
        card.style.setProperty('--tilt-y', `${(e.clientX - r.left - r.width/2) / (r.width/2) * 6}deg`);
      });
      card.addEventListener('mouseleave', () => {
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
      });
    });
  }

  const bttBtn = document.createElement('button');
  bttBtn.id = 'back-to-top';
  bttBtn.innerHTML = '<i class="ph ph-arrow-up"></i>';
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
  initGithubStats();
  initForms();
  initInteractions();
});
