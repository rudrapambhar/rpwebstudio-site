const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '✕' : '☰';
});

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('contactForm').addEventListener('submit', function (event) {
  event.preventDefault();
  const data = new FormData(this);
  const name = data.get('name').trim();
  const reply = data.get('reply').trim();
  const service = data.get('service');
  const message = data.get('message').trim();
  const text = `Hello RP.WebStudio!%0A%0AMy name: ${encodeURIComponent(name)}%0AMy email/phone: ${encodeURIComponent(reply)}%0AService: ${encodeURIComponent(service)}%0AProject details: ${encodeURIComponent(message || 'I would like to discuss my project.')}`;
  window.open(`https://wa.me/916352865904?text=${text}`, '_blank', 'noopener');
});
