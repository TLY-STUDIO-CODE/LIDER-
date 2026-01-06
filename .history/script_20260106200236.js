// Initialisation des animations AOS
AOS.init({
    duration: 1000,
    once: false,
});

// Effet de changement de couleur au scroll pour la navbar
window.addEventListener('scroll', function() {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.background = '#000';
        nav.style.padding = '10px 8%';
    } else {
        nav.style.background = 'rgba(10, 11, 16, 0.95)';
        nav.style.padding = '20px 8%';
    }
});

// Menu Mobile (Simple Toggle)
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Ajouter du CSS pour .nav-links.active si besoin
});