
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