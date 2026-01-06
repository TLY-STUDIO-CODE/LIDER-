// Correction de la galerie avec Alt Tags
function showMedia(type) {
    const container = document.getElementById('media-display');
    const tabs = document.querySelectorAll('.tab-btn');
    
    // Switch active class
    tabs.forEach(t => t.classList.remove('active'));
    event.currentTarget.classList.add('active');

    container.innerHTML = ""; 
    
    if(type === 'photos') {
        const photos = [
            {src: 'image1.jpg', alt: 'Elite Member Lider Noble'},
            {src: 'image2.jpg', alt: 'Combat tactique PUBG Erangel'},
            {src: 'image4.jpg', alt: 'Sniper position Lider Gaming'},
            {src: 'image5.jpg', alt: 'Victoire intense Chicken Dinner'},
            {src: 'image8.jpg', alt: 'Équipement haut niveau'},
            {src: 'image3.jpg', alt: 'Histoire et origine du clan'}
        ];
        photos.forEach(img => {
            container.innerHTML += `
                <div class="media-item">
                    <img src="${img.src}" alt="${img.alt}" style="width:100%; display:block; animation: fadeIn 0.8s forwards">
                </div>`;
        });
    } else {
        // Section Vidéos (6 items)
        for(let i=1; i<=6; i++) {
            container.innerHTML += `
                <div class="media-item video-card">
                    <div class="video-placeholder">
                        <i class="fas fa-play"></i>
                    </div>
                    <h3 style="padding:15px; font-size:1rem;">HIGHLIGHTS MATCH #${i}</h3>
                </div>`;
        }
    }
}

// Initialisation au chargement
window.onload = () => showMedia('photos');