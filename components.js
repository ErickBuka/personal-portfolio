/**
 * Eric Obuka — Shared Component Injection (DRY)
 * Injects the navbar, contact section, and footer across the portfolio.
 */

const Components = {
  injectNavbar() {
    const placeholder = document.getElementById('navbar-placeholder');
    if (!placeholder) return;

    const page = document.body.dataset.page || 'home';
    const home = page === 'home';
    const link = (href, label, key) =>
      `<a href="${href}" class="nav-link${page === key ? ' active' : ''}">${label}</a>`;

    const links = home
      ? link('#about', 'About', 'about') +
        link('#skills', 'Skills', 'skills') +
        link('#projects', 'Projects', 'projects') +
        link('case-studies.html', 'Work', 'work') +
        link('notes.html', 'Notes', 'notes') +
        link('#contact', 'Contact', 'contact')
      : link('index.html', 'Home', 'home') +
        link('index.html#about', 'About', 'about') +
        link('index.html#projects', 'Projects', 'projects') +
        link('case-studies.html', 'Work', 'work') +
        link('notes.html', 'Notes', 'notes') +
        link('index.html#contact', 'Contact', 'contact');

    placeholder.innerHTML = `
      <nav id="navbar">
        <div class="nav-inner">
          <a href="${home ? '#hero' : 'index.html'}" class="nav-logo">
            <img src="Asset/logo.png" alt="" class="nav-logo-img" style="height: 38px; width: auto; object-fit: contain;">
            Eric Obuka
          </a>

          <div class="nav-center-links">
            ${links}
          </div>

          <div class="nav-right">
            <div class="nav-actions">
              <button id="theme-toggle" class="theme-toggle" aria-label="Toggle visual theme">
                <i class="ph ph-sun" aria-hidden="true"></i>
                <i class="ph ph-moon" aria-hidden="true"></i>
              </button>

              <a href="${home ? '#contact' : 'index.html#contact'}" class="nav-cta nav-mobile-hide">Hire Me</a>
            </div>

            <button id="hamburger" class="hamburger" aria-label="Toggle navigation" aria-controls="mobile-menu" aria-expanded="false">
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>

      <div id="mobile-menu" class="mobile-menu">
        ${links}
        <a href="https://linkedin.com/in/erickoobuka" class="nav-link" target="_blank" rel="noopener">LinkedIn</a>
        <a href="${home ? '#contact' : 'index.html#contact'}" class="nav-cta" style="margin-block: 10px;">Hire Me</a>
      </div>
    `;
  },

  injectContactSection() {
    const placeholder = document.getElementById('contact-placeholder');
    if (!placeholder) return;

    const email = 'Erickobuka@gmail.com';

    placeholder.innerHTML = `
      <section id="contact">
        <div class="container">
          <div class="contact-inner">
            <div >
              <div class="section-label">Contact</div>
              <h2 class="section-title">Let's build <span>together</span></h2>
              <p class="section-subtitle">
                Open to remote Full-Stack Software Engineer and Product Engineer roles — currently available for new work.
              </p>

              <div class="contact-cta-row">
                <div class="contact-social-icons">
                  <a href="mailto:${email}" class="minimal-contact-btn" title="Email" aria-label="Email">
                    <i class="ph ph-envelope-simple" aria-hidden="true"></i>
                  </a>
                  <a href="https://linkedin.com/in/erickoobuka" class="minimal-contact-btn" title="LinkedIn" aria-label="LinkedIn" target="_blank" rel="noopener">
                    <i class="ph ph-linkedin-logo" aria-hidden="true"></i>
                  </a>
                  <a href="https://github.com/ErickBuka" class="minimal-contact-btn" title="GitHub" aria-label="GitHub" target="_blank" rel="noopener">
                    <i class="ph ph-github-logo" aria-hidden="true"></i>
                  </a>
                </div>

                <a href="Asset/Eric_Obuka_Resume.pdf" class="btn btn-outline resume-btn" target="_blank" rel="noopener">
                  <i class="ph ph-file-text" aria-hidden="true"></i> Résumé (PDF)
                </a>
              </div>
            </div>

            <div >
              <form name="contact" action="mailto:${email}" method="post" enctype="text/plain" class="contact-form" id="contact-form">
                <div class="form-row">
                  <div class="form-group">
                    <label for="name">Full Name</label>
                    <div class="input-wrap">
                      <i class="ph ph-user" aria-hidden="true"></i>
                      <input type="text" id="name" name="name" placeholder="John Doe" required>
                    </div>
                  </div>
                  <div class="form-group">
                    <label for="email">Email Address</label>
                    <div class="input-wrap">
                      <i class="ph ph-envelope" aria-hidden="true"></i>
                      <input type="email" id="email" name="email" placeholder="john@example.com" required>
                    </div>
                  </div>
                </div>
                <div class="form-group">
                  <label for="subject">Subject</label>
                  <div class="input-wrap">
                    <i class="ph ph-bookmark" aria-hidden="true"></i>
                    <input type="text" id="subject" name="subject" placeholder="Web Project" required>
                  </div>
                </div>
                <div class="form-group">
                  <label for="message">Message</label>
                  <div class="input-wrap">
                    <i class="ph ph-chat-centered-text" aria-hidden="true"></i>
                    <textarea id="message" name="message" rows="5" placeholder="Tell me about your project..." required></textarea>
                  </div>
                </div>
                <button type="submit" class="btn btn-gradient btn--block">
                  Send Message <i class="ph ph-paper-plane-tilt" aria-hidden="true"></i>
                </button>
                <div id="form-status" class="form-status" role="status" aria-live="polite"></div>
              </form>
            </div>
          </div>
        </div>
      </section>
    `;
  },

  injectFooter() {
    const placeholder = document.getElementById('footer-placeholder');
    if (!placeholder) return;

    placeholder.innerHTML = `
      <footer class="footer">
        <div class="container footer-inner">
          <div class="footer-logo">
            <img src="Asset/logo.png" alt="" style="height: 20px; width: auto; margin-right: 8px;">
            Eric Obuka
          </div>

          <nav class="footer-links" aria-label="Footer">
            <a href="index.html">Home</a>
            <a href="case-studies.html">Case Studies</a>
            <a href="notes.html">Notes</a>
            <a href="Asset/Eric_Obuka_Resume.pdf">Résumé</a>
          </nav>

          <p class="footer-copy">
            &copy; ${new Date().getFullYear()} Eric Obuka.
          </p>

          <div class="footer-socials">
            <a href="https://github.com/ErickBuka" class="social-link" aria-label="GitHub"><i class="ph ph-github-logo" aria-hidden="true"></i></a>
            <a href="https://linkedin.com/in/erickoobuka" class="social-link" aria-label="LinkedIn"><i class="ph ph-linkedin-logo" aria-hidden="true"></i></a>
          </div>
        </div>
      </footer>
    `;
  }
};

document.addEventListener('DOMContentLoaded', () => {
  Components.injectNavbar();
  Components.injectContactSection();
  Components.injectFooter();
});
