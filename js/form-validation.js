document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const fields = {
    name: document.getElementById('fullName'),
    email: document.getElementById('email'),
    subject: document.getElementById('subject'),
    message: document.getElementById('message')
  };
  const success = document.getElementById('formSuccess');

  function showError(field, message) {
    field.classList.add('invalid');
    const error = document.getElementById(`${field.id}Error`);
    if (error) error.textContent = message;
  }
  function clearError(field) {
    field.classList.remove('invalid');
    const error = document.getElementById(`${field.id}Error`);
    if (error) error.textContent = '';
  }
  Object.values(fields).forEach((field) => {
    field.addEventListener('input', () => clearError(field));
    field.addEventListener('change', () => clearError(field));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    success.classList.remove('show');
    let valid = true;
    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const subject = fields.subject.value.trim();
    const message = fields.message.value.trim();

    if (name.length < 2) { showError(fields.name, 'Please enter your name.'); valid = false; }
    else clearError(fields.name);

    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]{2,}$/.test(email)) {
      showError(fields.email, 'Please enter a valid email address.'); valid = false;
    } else clearError(fields.email);

    if (!subject) { showError(fields.subject, 'Please enter a subject.'); valid = false; }
    else clearError(fields.subject);

    if (message.length < 10) { showError(fields.message, 'Please write at least 10 characters.'); valid = false; }
    else clearError(fields.message);

    if (valid) {
      const messages = JSON.parse(localStorage.getItem('portfolio-messages') || '[]');
      messages.push({ name, email, subject, message, date: new Date().toISOString() });
      localStorage.setItem('portfolio-messages', JSON.stringify(messages));
      success.textContent = 'Thank you! Your message has been saved in this browser.';
      success.classList.add('show');
      form.reset();
    }
  });
});
