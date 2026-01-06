// Animation Scroll
ScrollReveal().reveal('.section-title', { origin: 'top', distance: '50px', duration: 1000 });
ScrollReveal().reveal('.member-card', { interval: 100, scale: 0.85, duration: 800 });
ScrollReveal().reveal('.history-text', { origin: 'right', distance: '100px', duration: 1200 });

// Galerie dynamique
function showMedia(type) {
    const container = document.getElementById('media-display');
    const btnPhotos = document.getElementById('btn-photos');
    const btnVideos = document.getElementById('btn-videos');
    
    container.innerHTML = ""; // Nettoie le conteneur
    
    if(type === 'photos') {
        btnPhotos.classList.add('active');
        btnVideos.classList.remove('active');
        // Liste de vos images
        const imgList = ['image1.jpg', 'image2.jpg', 'image3.jpg', 'image4.jpg', 'image5.jpg', 'image8.jpg', 'image1.jpg', 'image2.jpg', 'image4.jpg', 'image5.jpg', 'image4.jpg', 'image5.jpg'];
        
        imgList.forEach(src => {
            container.innerHTML += `
                <div class="media-item reveal-anim">
                    <img src="${src}" alt="LIDER Gallery" style="width:100%; height:200px; object-fit:cover; border-radius:10px;">
                </div>`;
        });
    } else {
        btnVideos.classList.add('active');
        btnPhotos.classList.remove('active');
        
        // Liste de vos vidéos (ici on répète 1.mp4 six fois comme exemple)
        const videoList = ['1.mp4', '2.mp4', '3.mp4', '4.mp4', '5.mp4', '6.mp4'];
        
        videoList.forEach((src, index) => {
            container.innerHTML += `
                <div class="media-item reveal-anim">
                    <video controls style="width:100%; height:200px; border-radius:10px; background:#000;">
                        <source src="${src}" type="video/mp4">
                        Votre navigateur ne supporte pas la lecture de vidéos.
                    </video>
                    <h3 style="font-size:1rem; padding:10px; color:var(--primary); font-family:'Orbitron';">
                        Clip Gameplay #${index + 1}
                    </h3>
                </div>`;
        });
    }
}

// Lancement par défaut au chargement de la page
window.onload = () => showMedia('photos');