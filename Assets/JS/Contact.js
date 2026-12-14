/*=============== CONTACT FORM VALIDATION & EMAIL DELIVERY ===============*/
const contactForm = document.getElementById('contact-form');
const contactName = document.getElementById('contact-name');
const contactEmail = document.getElementById('contact-email');
const contactSubject = document.getElementById('contact-subject');
const contactMessageInput = document.getElementById('contact-message-input');
const contactStatus = document.getElementById('contact-message');
const contactSubmit = document.getElementById('contact-submit');

const RECIPIENT_EMAIL = 'niyikizaeric250@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const showStatus = (text, type) => {
  if (!contactStatus) return;
  contactStatus.textContent = text;
  contactStatus.classList.remove('color-error', 'color-success');
  if (type) {
    contactStatus.classList.add(type === 'error' ? 'color-error' : 'color-success');
  }
};

const setSubmitting = (isSubmitting) => {
  if (!contactSubmit) return;
  contactSubmit.disabled = isSubmitting;
  contactSubmit.style.opacity = isSubmitting ? '0.7' : '';
  contactSubmit.style.pointerEvents = isSubmitting ? 'none' : '';
};

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = contactName.value.trim();
    const email = contactEmail.value.trim();
    const subject = contactSubject.value.trim();
    const body = contactMessageInput.value.trim();

    if (!name || !email || !subject || !body) {
      showStatus('Please fill in all required fields marked with *.', 'error');
      return;
    }

    if (!EMAIL_PATTERN.test(email)) {
      showStatus('Please enter a valid email address.', 'error');
      contactEmail.focus();
      return;
    }

    setSubmitting(true);
    showStatus('Sending your message...', '');

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          _replyto: email,
          _subject: `[Portfolio] ${subject}`,
          message: body,
          _template: 'table',
          _captcha: 'false'
        })
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok && (result.success === 'true' || result.success === true || !result.error)) {
        showStatus(
          `Thank you, ${name}! Your message has been sent to Eric's email.`,
          'success'
        );
        contactForm.reset();
      } else {
        throw new Error(result.message || 'Email delivery failed');
      }
    } catch (err) {
      showStatus(
        `Could not send automatically right now. Please email ${RECIPIENT_EMAIL} directly.`,
        'error'
      );
    } finally {
      setSubmitting(false);
    }
  });
}
