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

  // 1. Scroll handling (Navbar shadow + Active link)
  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 20);
    
    // Highlight active link
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= (sec.offsetTop - 120)) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }, { passive: true });

  // 2. Mobile Menu
  if (hamburger && mobileMenu) {
    const toggleMenu = (open) => {
      const isOpen = open !== undefined ? open : !mobileMenu.classList.contains('open');
      mobileMenu.classList.toggle('open', isOpen);
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    hamburger.addEventListener('click', () => toggleMenu());
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => toggleMenu(false));
    });
  }

  // 3. Smooth Scroll
  document.addEventListener('click', (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor || anchor.getAttribute('href') === '#') return;
    
    const target = document.getElementById(anchor.getAttribute('href').slice(1));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      if (!utils.isMobile()) history.replaceState(null, '', anchor.getAttribute('href'));
    }
  });
}

// ── HERO EFFECTS (Particles & Typewriter) ───────────────────────────────
function initHeroEffects() {
  const hero = document.getElementById('hero');
  const typewriterEl = document.getElementById('typewriter');
  if (!hero || utils.reducedMotion()) return;

  // 1. Typewriter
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

  // 2. Dynamic Particles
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

// ── CORE COMPONENTS ──────────────────────────────────────────────────────
function initForms() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-status');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    
    // Simple bot check
    if (form.querySelector('input[name="bot-field"]')?.value) return;

    btn.innerHTML = '<i class="ph ph-spinner-gap anim-spin"></i> Sending...';
    btn.disabled = true;

    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString()
      });
      if (res.ok) {
        showStatus('Message sent! I will get back to you soon.', 'success');
        form.reset();
      } else throw new Error();
    } catch {
      showStatus('Error sending. Please try again or email directly.', 'error');
    } finally {
      btn.innerHTML = originalText;
      btn.disabled = false;
    }
  });

  function showStatus(msg, type) {
    if (!feedback) return;
    feedback.textContent = msg;
    feedback.style.display = 'block';
    feedback.style.color = type === 'success' ? 'var(--clr-pri)' : '#f59e0b';
    setTimeout(() => feedback.style.display = 'none', 6000);
  }
}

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

// ── INTERACTIVE ELEMENTS ────────────────────────────────────────────────
function initInteractions() {
  // 1. Scroll Reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // 2. Card Tilt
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

  // 3. Copy Email
  const copyBtn = document.getElementById('contact-email-card');
  if (copyBtn) {
    copyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      navigator.clipboard.writeText(CONTACT_EMAIL).then(() => {
        const t = document.createElement('div');
        t.className = 'toast';
        t.textContent = 'Email copied!';
        document.body.appendChild(t);
        setTimeout(() => t.remove(), 3000);
      });
    });
  }

  // 4. Back to Top
  const bttBtn = document.createElement('button');
  bttBtn.id = 'back-to-top';
  bttBtn.innerHTML = '<i class="ph ph-arrow-up"></i>';
  bttBtn.setAttribute('aria-label', 'Back to top');
  document.body.appendChild(bttBtn);

  window.addEventListener('scroll', () => {
    bttBtn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  bttBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initModals() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;
  
  const closeBtn = document.getElementById('close-project-modal');
  
  // Open modal logic
  document.querySelectorAll('.open-modal-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.project-card');
      if (!card) return;
      
      const img = card.querySelector('img').src;
      const title = card.querySelector('.project-title').textContent;
      const badge = card.querySelector('.project-badge').textContent;
      const desc = card.querySelector('.project-desc').innerHTML;
      const tech = card.querySelector('.project-tech').innerHTML;
      
      document.getElementById('modal-image').src = img;
      document.getElementById('modal-title').textContent = title;
      document.getElementById('modal-badge').textContent = badge;
      document.getElementById('modal-desc').innerHTML = desc;
      document.getElementById('modal-tech').innerHTML = tech;
      
      const caseStudyLink = card.getAttribute('data-link');
      const readCaseStudyBtn = document.getElementById('modal-case-study-btn');
      if (readCaseStudyBtn) {
        if (caseStudyLink) {
          readCaseStudyBtn.href = caseStudyLink;
          readCaseStudyBtn.style.display = 'inline-flex';
        } else {
          readCaseStudyBtn.style.display = 'none';
        }
      }
      
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });
  
  // Close modal logic
  const close = () => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };
  
  if (closeBtn) closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('active')) close(); });
}

function initLightbox() {
  const triggers = document.querySelectorAll('.lightbox-trigger');
  const lightbox = document.getElementById('lightbox');
  if (triggers.length === 0 || !lightbox) return;

  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxThumbnails = document.getElementById('lightbox-thumbnails');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const closeBtn = document.getElementById('lightbox-close');

  let currentIndex = 0;
  let currentImagesData = [];
  let thumbs = [];

  function showImage(index) {
    if (currentImagesData.length === 0) return;
    if (index < 0) index = currentImagesData.length - 1;
    if (index >= currentImagesData.length) index = 0;
    currentIndex = index;

    const data = currentImagesData[currentIndex];
    lightboxImage.src = data.src;
    lightboxImage.alt = data.alt;

    thumbs.forEach(t => t.classList.remove('active'));
    if (thumbs[currentIndex]) {
      thumbs[currentIndex].classList.add('active');
      thumbs[currentIndex].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }

  // Open Lightbox
  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const galleryCategory = trigger.getAttribute('data-gallery');
      
      let relevantTriggers = [];
      if (galleryCategory) {
        relevantTriggers = Array.from(document.querySelectorAll(`.lightbox-trigger[data-gallery="${galleryCategory}"]`));
      } else {
        relevantTriggers = [trigger]; // Fallback if no category
      }

      currentImagesData = relevantTriggers.map(t => ({
        src: t.src,
        alt: t.alt || 'Gallery Image'
      }));

      // Find the index of the clicked image
      currentIndex = relevantTriggers.indexOf(trigger);
      if (currentIndex === -1) currentIndex = 0;

      // Create thumbnails dynamically
      lightboxThumbnails.innerHTML = '';
      currentImagesData.forEach((data, index) => {
        const thumb = document.createElement('img');
        thumb.src = data.src;
        thumb.alt = data.alt;
        thumb.className = 'lightbox-thumb';
        thumb.addEventListener('click', () => showImage(index));
        lightboxThumbnails.appendChild(thumb);
      });

      thumbs = document.querySelectorAll('.lightbox-thumb');

      showImage(currentIndex);
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  // Controls
  prevBtn.addEventListener('click', () => showImage(currentIndex - 1));
  nextBtn.addEventListener('click', () => showImage(currentIndex + 1));
  
  const close = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };
  closeBtn.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-content')) close();
  });
  
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
    if (e.key === 'ArrowRight') showImage(currentIndex + 1);
  });
}

// ── INITIALIZATION ───────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initHeroEffects();
  initForms();
  initInteractions();
  initModals();
  initLightbox();

  // Simple Footer Year
  const year = document.getElementById('footer-year');
  if (year) year.textContent = new Date().getFullYear();
  
  // PDF Modal
  const modal = document.getElementById('pdf-modal');
  const openPdf = document.getElementById('open-pdf-btn');
  const closePdf = document.getElementById('close-pdf-btn');
  if (modal && openPdf) {
    openPdf.addEventListener('click', (e) => { e.preventDefault(); modal.classList.add('active'); document.body.style.overflow = 'hidden'; });
    const close = () => { modal.classList.remove('active'); document.body.style.overflow = ''; };
    if (closePdf) closePdf.addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  }
});
