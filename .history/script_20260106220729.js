// Animation Scroll
ScrollReveal().reveal('.section-title', { origin: 'top', distance: '50px', duration: 1000 });
ScrollReveal().reveal('.member-card', { interval: 100, scale: 0.85, duration: 800 });
ScrollReveal().reveal('.history-text', { origin: 'right', distance: '100px', duration: 1200 });

// Galerie dynamique
function showMedia(type) {
    const container = document.getElementById('media-display');
    const btnPhotos = document.getElementById('btn-photos');
    const btnVideos = document.getElementById('btn-videos');
    
    container.innerHTML = "";
    
    if(type === 'photos') {
        btnPhotos.classList.add('active');
        btnVideos.classList.remove('active');
        const imgList = ['image1.jpg', 'image2.jpg', 'image3.jpg', 'image4.jpg', 'image5.jpg', 'image8.jpg', 'image1.jpg', 'image2.jpg', 'image4.jpg', 'image5.jpg', 'image4.jpg', 'image5.jpg'];
        imgList.forEach(src => {
            container.innerHTML += `<div class="member-card"><img src="${src}" style="height:200px"></div>`;
        });
    } else {
        btnVideos.classList.add('active');
        btnPhotos.classList.remove('active');
        for(let i=1; i<=6; i++) {
            container.innerHTML += `
                <div class="member-card">
                    <div style="background:#000; height:200px; display:flex; align-items:center; justify-content:center;">
                        <i class="fas fa-play-circle" style="font-size:4rem; color:var(--secondary);"></i>
                    </div>
                    <h3 style="padding:10px">Clip Gameplay #${i}</h3>
                </div>`;
        }
    }
}

// Lancement par défaut
window.onload = () => showMedia('photos');