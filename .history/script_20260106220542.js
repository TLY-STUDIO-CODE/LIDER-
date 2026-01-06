// Animation Scroll
ScrollReveal().reveal('.section-title', { origin: 'top', distance: '50px', duration: 1000 });
ScrollReveal().reveal('.member-card', { interval: 100, scale: 0.85, duration: 800 });
ScrollReveal().reveal('.history-text', { origin: 'right', distance: '100px', duration: 1200 });

// Galerie dynamique
function showMedia(type) {
    const container = document.getElementById('media-display');
    const btnPhotos = document.getElementById('btn-photos');
    const btnVideos = document.getElementById('btn-videos');
    
    container.innerHTML = ""; // Vide le contenu actuel
    
    if(type === 'photos') {
        btnPhotos.classList.add('active');
        btnVideos.classList.remove('active');
        // Liste des images
        const imgList = ['image1.jpg', 'image2.jpg', 'image3.jpg', 'image4.jpg', 'image5.jpg', 'image8.jpg', 'image1.jpg', 'image2.jpg', 'image4.jpg', 'image5.jpg', 'image4.jpg', 'image5.jpg'];
        
        imgList.forEach(src => {
            container.innerHTML += `
                <div class="media-item">
                    <img src="${src}" alt="Lider Gaming Action" style="width:100%; height:250px; object-fit:cover; border-radius:10px;">
                </div>`;
        });
    } else {
        btnVideos.classList.add('active');
        btnPhotos.classList.remove('active');
        
        // Configuration de votre vidéo 1.mp4
        // Nous créons une grille de vidéos (ici la même vidéo répétée pour l'exemple, ou une seule)
        const videoList = ['1.mp4']; 
        
        videoList.forEach((src, index) => {
            container.innerHTML += `
                <div class="media-item video-card">
                    <video controls poster="image4.jpg" style="width:100%; border-radius:10px; border: 1px solid var(--primary);">
                        <source src="${src}" type="video/mp4">
                        Votre navigateur ne supporte pas la lecture de vidéos.
                    </video>
                    <h3 style="padding:15px; font-family:'Orbitron'; font-size:1rem; color:var(--primary);">
                        <i class="fas fa-play"></i> LIDER ZENITH - Gameplay #${index + 1}
                    </h3>
                </div>`;
        });
    }
}

// Initialisation au chargement
window.addEventListener('DOMContentLoaded', () => {
    showMedia('photos');
});