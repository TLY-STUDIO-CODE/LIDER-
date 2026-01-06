// Animation au défilement (ScrollReveal)
ScrollReveal().reveal('.section-title', { delay: 200, origin: 'top', distance: '50px' });
ScrollReveal().reveal('.member-card', { delay: 300, interval: 100, origin: 'bottom', distance: '50px' });
ScrollReveal().reveal('.history-img', { delay: 400, origin: 'left', distance: '100px' });

// Navigation fluide
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Système de Galerie Dynamique (Simulé)
function showMedia(type) {
    const container = document.getElementById('media-display');
    container.innerHTML = ""; // Vide le container
    
    if(type === 'photos') {
        // Simule l'affichage de 10 photos avec vos fichiers
        const photos = ['image1.jpg', 'image2.jpg', 'image3.jpg', 'image4.jpg', 'image5.jpg', 'image8.jpg'];
        photos.forEach(src => {
            container.innerHTML += `<div class="media-item"><img src="${src}" style="width:100%; animation: fadeIn 0.5s"></div>`;
        });
    } else {
        // Simule l'affichage de 6 vidéos
        for(let i=1; i<=6; i++) {
            container.innerHTML += `
                <div class="media-item">
                    <div style="background:#000; height:200px; display:flex; align-items:center; justify-content:center;">
                        <i class="fas fa-play-circle" style="font-size:3rem; color:red;"></i>
                    </div>
                    <h3 style="padding:10px">Gameplay Match #${i}</h3>
                </div>`;
        }
    }
}

// Initialisation de la galerie
showMedia('photos');