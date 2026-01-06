// Initialisation des animations au scroll
AOS.init({
    duration: 1000,
    once: true
});

// Menu Mobile
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    nav.classList.toggle('nav-active');
});

// Filtrage Galerie (Photo / Vidéo)
function filterGallery(type) {
    const items = document.querySelectorAll('.g-item');
    const btns = document.querySelectorAll('.tab-btn');
    
    // Update buttons
    btns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    items.forEach(item => {
        if (item.classList.contains(type)) {
            item.classList.remove('hidden');
        } else {
            item.classList.add('hidden');
        }
    });
}

// Navigation fluide
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});