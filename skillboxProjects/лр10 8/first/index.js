document.addEventListener('DOMContentLoaded', function() {
    const fullImageContainer = document.getElementById('fullImage');
    const cats = document.querySelectorAll('.cat');
    
    cats.forEach(function(cat) {
        cat.addEventListener('click', function(event) {
            const imageUrl = this.getAttribute('src');
            
            fullImageContainer.innerHTML = '';
            
            const fullImg = document.createElement('img');
            fullImg.src = imageUrl;
            fullImg.alt = this.alt;
            fullImg.style.maxWidth = '100%';
            fullImg.style.maxHeight = '100%';
            
            fullImageContainer.appendChild(fullImg);
        });
    });
});