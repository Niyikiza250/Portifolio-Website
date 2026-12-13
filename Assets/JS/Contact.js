/*=============== CONTACT FORM VALIDATION & SUBMISSION ===============*/
const contactForm = document.getElementById('contact-form');
const contactName = document.getElementById('contact-name');
const contactEmail = document.getElementById('contact-email');
const contactSubject = document.getElementById('contact-subject');
const contactMessageInput = document.getElementById('contact-message-input');
const contactStatus = document.getElementById('contact-message');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const showStatus = (text, type) => {
  if (!contactStatus) return;
  contactStatus.textContent = text;
  contactStatus.classList.remove('color-error', 'color-success');
  if (type) {
    contactStatus.classList.add(type === 'error' ? 'color-error' : 'color-success');
  }
};

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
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

    const mailtoSubject = encodeURIComponent(`[Portfolio] ${subject}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${body}`
    );

    showStatus(
      `Thank you, ${name}! Your message is ready — opening your email client to send it.`,
      'success'
    );

    window.location.href = `mailto:niyikizaeric250@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    contactForm.reset();

    setTimeout(() => {
      showStatus('', '');
    }, 6000);
  });
}
