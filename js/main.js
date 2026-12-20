// Mobile navigation
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');

if (toggle && links) {
    toggle.addEventListener('click', () => {
        const open = links.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
    });
}

// Footer year
document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
});

// Project image lightbox
const lightbox = document.querySelector('.lightbox');

if (lightbox) {
    const lightboxImg = lightbox.querySelector('img');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    let lastTrigger = null;

    const close = () => {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
        if (lastTrigger) lastTrigger.focus();
    };

    document.querySelectorAll('.project-media').forEach((btn) => {
        btn.addEventListener('click', () => {
            const img = btn.querySelector('img');
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lastTrigger = btn;
            lightbox.classList.add('open');
            document.body.style.overflow = 'hidden';
            closeBtn.focus();
        });
    });

    lightbox.addEventListener('click', close);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('open')) close();
    });
}

// Contact form: compose an email in the visitor's mail app
const form = document.querySelector('#contact-form');

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = new FormData(form);
        const subject = `[${data.get('topic')}] Message from ${data.get('name')}`;
        const body = `${data.get('message')}\n\n—\n${data.get('name')}\n${data.get('email')}`;
        window.location.href =
            `mailto:khofifahdharmasari7@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
}

// Print resume
const printBtn = document.querySelector('[data-print]');
if (printBtn) printBtn.addEventListener('click', () => window.print());
