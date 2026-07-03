// Main JavaScript for Brew Bliss Cafe interactions.

const orderButtons = document.querySelectorAll('.order-btn');
const contactForm = document.getElementById('contactForm');
const toastElement = document.getElementById('toast');

/**
 * Show a temporary toast notification.
 * @param {string} message - The message to display.
 */
function showToast(message) {
  toastElement.textContent = message;
  toastElement.classList.add('show');

  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toastElement.classList.remove('show');
  }, 3200);
}

/**
 * Handle click events for order buttons.
 * @param {MouseEvent} event
 */
function handleOrderClick(event) {
  const button = event.currentTarget;
  const coffeeName = button.dataset.coffee || 'your coffee';
  showToast(`Thank you for your order ☕ ${coffeeName} is on its way!`);
}

orderButtons.forEach((button) => {
  button.addEventListener('click', handleOrderClick);
});

/**
 * Validate a contact form field value.
 * @param {HTMLInputElement|HTMLTextAreaElement} field
 * @returns {boolean}
 */
function validateField(field) {
  return field.value.trim().length > 0;
}

/**
 * Handle the contact form submission event.
 * @param {SubmitEvent} event
 */
function handleContactSubmit(event) {
  event.preventDefault();

  const name = contactForm.name;
  const email = contactForm.email;
  const message = contactForm.message;

  const isNameValid = validateField(name);
  const isEmailValid = validateField(email) && email.checkValidity();
  const isMessageValid = validateField(message);

  if (!isNameValid || !isEmailValid || !isMessageValid) {
    showToast('Please complete all fields before sending.');
    return;
  }

  showToast('Thank you! We will contact you soon ☕');
  contactForm.reset();
}

if (contactForm) {
  contactForm.addEventListener('submit', handleContactSubmit);
}
