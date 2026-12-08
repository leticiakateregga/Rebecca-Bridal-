// JavaScript interactions for Rebecca Bridal. Study and practise explaining this code.
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', function () {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
  });
}
const yearElement = document.getElementById('year');
if (yearElement) yearElement.textContent = new Date().getFullYear();
const styleButton = document.getElementById('styleButton');
if (styleButton) {
  styleButton.addEventListener('click', function () {
    const selectedStyle = document.getElementById('styleChoice').value;
    const result = document.getElementById('styleResult');
    if (selectedStyle === '') result.textContent = 'Please choose a style first.';
    else if (selectedStyle === 'Classic and elegant') result.textContent = 'A classic and elegant look may be a good starting point. Ask us about suitable options.';
    else if (selectedStyle === 'Simple and modern') result.textContent = 'A simple and modern look may suit your taste. Contact us to discuss ideas.';
    else result.textContent = 'A romantic and detailed look may inspire you. Ask us about available choices.';
  });
}
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const customerName = document.getElementById('customerName').value.trim();
    const customerMessage = document.getElementById('customerMessage').value.trim();
    const feedback = document.getElementById('formFeedback');
    if (customerName === '' || customerMessage === '') feedback.textContent = 'Please enter your name and message.';
    else {
      const fullMessage = 'Hello Rebecca Bridal, my name is ' + customerName + '. ' + customerMessage;
      const whatsappLink = 'https://wa.me/256772664006?text=' + encodeURIComponent(fullMessage);
      feedback.textContent = 'WhatsApp is opening. Press Send there to deliver your message.';
      window.open(whatsappLink, '_blank', 'noopener');
    }
  });
}
