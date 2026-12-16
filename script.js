// Mobile navigation menu
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');

menuToggle.addEventListener('click', function () {
    nav.classList.toggle('active');

    const isOpen = nav.classList.contains('active');
    menuToggle.setAttribute('aria-expanded', isOpen);
});

// Close menu after clicking a navigation link
const navLinks = nav.querySelectorAll('a');

navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
        nav.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
    });
});

// Display current year in footer
document.getElementById('year').textContent = new Date().getFullYear();
