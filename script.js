// Wait for page to fully load before running any JavaScript
document.addEventListener('DOMContentLoaded', function() {

    // ── NAVBAR SCROLL EFFECT ──
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.8)';
        navbar.style.borderBottom = '1px solid #6c63ff';
    } else {
        navbar.style.backgroundColor = '#0a0a0a';
        navbar.style.backdropFilter = 'none';
        navbar.style.boxShadow = 'none';
        navbar.style.borderBottom = '1px solid #2a2a2a';
    }
});

    // ── AUTO UPDATE YEAR ──
    const yearEl = document.querySelector('.footer-note');
    if (yearEl) {
        const currentYear = new Date().getFullYear();
        yearEl.textContent = '© ' + currentYear + ' Tumiki Harini. All Rights Reserved.';
    }

    // ── ACTIVE NAV LINK ON SCROLL ──
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', function() {
        let currentSection = '';

        sections.forEach(function(section) {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(function(link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + currentSection) {
                link.classList.add('active');
            }
        });
    });

});