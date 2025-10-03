document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('modal-galeria');
    const modalImg = document.getElementById('img-modal');
    const captionText = document.getElementById('caption');
    const closeBtn = document.querySelector('.close');
    
    const galleryItems = document.querySelectorAll('.galeria-item img');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            modal.style.display = 'block';
            modalImg.src = this.src;
            captionText.innerHTML = this.getAttribute('data-desc');
        });
    });
    
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});