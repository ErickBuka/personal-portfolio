/**
 * Form Validation Module
 * Handles client-side validation, error display, and submission feedback
 */

const FormValidator = {
  /**
   * Validate email format
   * @param {string} email - Email to validate
   * @returns {boolean}
   */
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Validate required field
   * @param {string} value - Field value
   * @returns {boolean}
   */
  isRequired(value) {
    return value.trim().length > 0;
  },

  /**
   * Validate field length
   * @param {string} value - Field value
   * @param {number} minLength - Minimum length
   * @returns {boolean}
   */
  isValidLength(value, minLength = 3) {
    return value.trim().length >= minLength;
  },

  /**
   * Set validation state on field
   * @param {HTMLElement} field - Input field
   * @param {boolean} isValid - Whether field is valid
   * @param {string} message - Error or success message
   */
  setFieldState(field, isValid, message = '') {
    const errorEl = field.parentElement.querySelector('.form-error');
    const successEl = field.parentElement.querySelector('.form-success');

    if (isValid === null) {
      // Reset state
      field.removeAttribute('aria-invalid');
      if (errorEl) errorEl.textContent = '';
      if (successEl) successEl.textContent = '';
    } else if (isValid) {
      field.setAttribute('aria-invalid', 'false');
      if (successEl) successEl.textContent = message || 'Valid';
    } else {
      field.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.textContent = message || 'Invalid';
    }
  },

  /**
   * Validate contact form
   * @param {HTMLFormElement} form - Form to validate
   * @returns {boolean}
   */
  validateContactForm(form) {
    const nameField = form.querySelector('input[name="name"]');
    const emailField = form.querySelector('input[name="email"]');
    const messageField = form.querySelector('textarea[name="message"]');
    
    let isValid = true;

    // Validate name
    if (!this.isRequired(nameField.value)) {
      this.setFieldState(nameField, false, 'Name is required');
      isValid = false;
    } else if (!this.isValidLength(nameField.value, 2)) {
      this.setFieldState(nameField, false, 'Name must be at least 2 characters');
      isValid = false;
    } else {
      this.setFieldState(nameField, true, 'Name looks good');
    }

    // Validate email
    if (!this.isRequired(emailField.value)) {
      this.setFieldState(emailField, false, 'Email is required');
      isValid = false;
    } else if (!this.isValidEmail(emailField.value)) {
      this.setFieldState(emailField, false, 'Enter a valid email address');
      isValid = false;
    } else {
      this.setFieldState(emailField, true, 'Email is valid');
    }

    // Validate message
    if (!this.isRequired(messageField.value)) {
      this.setFieldState(messageField, false, 'Message is required');
      isValid = false;
    } else if (!this.isValidLength(messageField.value, 10)) {
      this.setFieldState(messageField, false, 'Message must be at least 10 characters');
      isValid = false;
    } else {
      this.setFieldState(messageField, true, 'Message looks good');
    }

    return isValid;
  },

  /**
   * Show form feedback message
   * @param {HTMLFormElement} form - Form element
   * @param {string} message - Message to show
   * @param {string} type - 'success', 'error', or 'loading'
   */
  showFeedback(form, message, type = 'success') {
    let feedbackEl = form.querySelector('.form-feedback');
    
    if (!feedbackEl) {
      feedbackEl = document.createElement('div');
      feedbackEl.className = 'form-feedback';
      form.prepend(feedbackEl);
    }

    feedbackEl.textContent = message;
    feedbackEl.className = `form-feedback ${type} show`;

    if (type !== 'loading') {
      setTimeout(() => {
        feedbackEl.classList.remove('show');
      }, 5000);
    }
  },

  /**
   * Reset form state
   * @param {HTMLFormElement} form - Form to reset
   */
  resetForm(form) {
    form.querySelectorAll('input, textarea').forEach(field => {
      this.setFieldState(field, null);
    });
  },

  /**
   * Initialize form validation
   * @param {HTMLFormElement} form - Form to validate
   */
  init(form) {
    if (!form) return;

    const fields = form.querySelectorAll('input, textarea');

    // Real-time validation on blur
    fields.forEach(field => {
      field.addEventListener('blur', () => {
        if (field.name === 'email') {
          this.setFieldState(
            field,
            this.isValidEmail(field.value),
            this.isValidEmail(field.value) ? 'Email is valid' : 'Invalid email format'
          );
        } else if (field.name === 'name') {
          this.setFieldState(
            field,
            this.isValidLength(field.value, 2),
            this.isValidLength(field.value, 2) ? 'Name looks good' : 'Name too short'
          );
        } else if (field.name === 'message') {
          this.setFieldState(
            field,
            this.isValidLength(field.value, 10),
            this.isValidLength(field.value, 10) ? 'Message looks good' : 'Message too short'
          );
        }
      });

      // Clear error state on focus
      field.addEventListener('focus', () => {
        const currentState = field.getAttribute('aria-invalid');
        if (currentState === 'true' || currentState === 'false') {
          const errorEl = field.parentElement.querySelector('.form-error');
          if (errorEl) errorEl.textContent = '';
        }
      });
    });

    // Form submission
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!this.validateContactForm(form)) {
        this.showFeedback(form, 'Please fix the errors above', 'error');
        return;
      }

      this.showFeedback(form, 'Sending message...', 'loading');

      try {
        // Submit to Netlify (if form has data-netlify attribute)
        const formData = new FormData(form);
        const response = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(formData),
        });

        if (response.ok) {
          this.showFeedback(form, '✓ Message sent successfully! I\'ll get back to you soon.', 'success');
          form.reset();
          this.resetForm(form);
        } else {
          this.showFeedback(form, 'Error sending message. Please try again.', 'error');
        }
      } catch (error) {
        console.error('Form submission error:', error);
        this.showFeedback(form, 'Error sending message. Please try again.', 'error');
      }
    });
  }
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('form[name="contact"]');
    if (contactForm) FormValidator.init(contactForm);
  });
} else {
  const contactForm = document.querySelector('form[name="contact"]');
  if (contactForm) FormValidator.init(contactForm);
}
