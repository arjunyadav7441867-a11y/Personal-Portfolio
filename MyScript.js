
const page = document.documentElement;

window.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'touch') {
        page.classList.toggle('show', window.innerWidth - event.clientX <= 32);
    }
});

// Added hamburger for Android device
const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('.main-nav');

function setMenu(isOpen) {
    nav.classList.toggle('open', isOpen);
    btn.textContent = isOpen ? '✕' : '☰';
    btn.setAttribute('aria-expanded', isOpen);
}

btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', () => setMenu(false))
);

// For contact page 
const form = document.querySelector('.contact-form');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const button = form.querySelector('.submit-btn');
    button.disabled = true;
    button.textContent = 'Sending...';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form)
      });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);

    //   alert('Message sent!');
      location.reload();
    } catch (error) {
      alert('Message not sent. Please try again.');
      button.disabled = false;
      button.textContent = 'Send Message';
    }
  });