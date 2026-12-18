/**
 * Eric Obuka — Shared Component Injection (DRY)
 * Injects the navbar, contact section, and footer into the portfolio homepage.
 */

const Components = {
  injectNavbar() {
    const placeholder = document.getElementById('navbar-placeholder');
    if (!placeholder) return;

    const links = `
      <a href="#about" class="nav-link">About</a>
      <a href="#skills" class="nav-link">Skills</a>
      <a href="#projects" class="nav-link">Projects</a>
      <a href="#contact" class="nav-link">Contact</a>
    `;

    placeholder.innerHTML = `
      <nav id="navbar">
        <div class="nav-inner">
          <a href="#hero" class="nav-logo">
            <img src="Asset/logo.png" alt="EO" class="nav-logo-img" style="height: 38px; width: auto; object-fit: contain;">
            Eric Obuka
          </a>

          <div class="nav-center-links">
            ${links}
          </div>

          <div class="nav-right">
            <div class="nav-actions">
              <button id="theme-toggle" class="theme-toggle" aria-label="Toggle visual theme">
                <i class="ph ph-sun"></i>
                <i class="ph ph-moon"></i>
              </button>

              <a href="#contact" class="nav-cta nav-mobile-hide">Hire Me</a>
            </div>

            <button id="hamburger" class="hamburger" aria-label="Toggle navigation" aria-expanded="false">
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
        <a href="#contact" class="nav-cta" style="margin-block: 10px;">Hire Me</a>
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
            <div class="reveal">
              <div class="section-label">04 — Contact</div>
              <h2 class="section-title">Let's build <span>together</span></h2>
              <p class="section-subtitle">Currently accepting web development roles, freelance projects, and full-stack engineering work globally.</p>

              <div class="contact-cta-row">
                <div class="contact-social-icons">
                  <a href="mailto:${email}" class="minimal-contact-btn" title="Email">
                    <i class="ph ph-envelope-simple"></i>
                  </a>
                  <a href="https://linkedin.com/in/erickoobuka" class="minimal-contact-btn" title="LinkedIn" target="_blank" rel="noopener">
                    <i class="ph ph-linkedin-logo"></i>
                  </a>
                  <a href="https://github.com/ErickBuka" class="minimal-contact-btn" title="GitHub" target="_blank" rel="noopener">
                    <i class="ph ph-github-logo"></i>
                  </a>
                </div>

                <a href="Asset/Software_Engineer_CV.md" class="btn btn-outline resume-btn" target="_blank" rel="noopener">
                  <i class="ph ph-file-text"></i> Résumé
                </a>
              </div>
            </div>

            <div class="reveal">
              <form name="contact" action="/" method="POST" data-netlify="true" netlify-honeypot="bot-field" class="contact-form" id="contact-form">
                <input type="hidden" name="form-name" value="contact">
                <p style="display:none">
                  <label>Don't fill this out if you're human: <input type="text" name="bot-field"></label>
                </p>

                <div class="form-row">
                  <div class="form-group">
                    <label for="name">Full Name</label>
                    <div class="input-wrap">
                      <i class="ph ph-user"></i>
                      <input type="text" id="name" name="name" placeholder="John Doe" required>
                    </div>
                  </div>
                  <div class="form-group">
                    <label for="email">Email Address</label>
                    <div class="input-wrap">
                      <i class="ph ph-envelope"></i>
                      <input type="email" id="email" name="email" placeholder="john@example.com" required>
                    </div>
                  </div>
                </div>
                <div class="form-group">
                  <label for="subject">Subject</label>
                  <div class="input-wrap">
                    <i class="ph ph-bookmark"></i>
                    <input type="text" id="subject" name="subject" placeholder="Web Project" required>
                  </div>
                </div>
                <div class="form-group">
                  <label for="message">Message</label>
                  <div class="input-wrap">
                    <i class="ph ph-chat-centered-text"></i>
                    <textarea id="message" name="message" rows="5" placeholder="Tell me about your project..." required></textarea>
                  </div>
                </div>
                <button type="submit" class="btn btn-gradient btn--block">
                  Send Message <i class="ph ph-paper-plane-tilt"></i>
                </button>
                <div id="form-status" class="form-status"></div>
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
            <img src="Asset/logo.png" alt="EO" style="height: 20px; width: auto; margin-right: 8px;">
            Eric Obuka
          </div>

          <p class="footer-copy">
            &copy; ${new Date().getFullYear()} Eric Obuka.
          </p>

          <div class="footer-socials">
            <a href="https://github.com/ErickBuka" class="social-link" aria-label="GitHub"><i class="ph ph-github-logo"></i></a>
            <a href="https://linkedin.com/in/erickoobuka" class="social-link" aria-label="LinkedIn"><i class="ph ph-linkedin-logo"></i></a>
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
