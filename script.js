document.addEventListener('DOMContentLoaded', function() {
    // Crear corazones flotantes
    function createHearts() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        
        // Tamaño aleatorio
        const size = Math.random() * 20 + 10;
        heart.style.width = `${size}px`;
        heart.style.height = `${size}px`;
        
        // Posición aleatoria
        heart.style.left = Math.random() * 100 + 'vw';
        
        // Color aleatorio (rojo o rosa)
        const colors = ['#ff6b6b', '#ff8e8e', '#ffb3b3', '#ffd8d8'];
        heart.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Rotación aleatoria
        heart.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        // Duración de animación aleatoria
        heart.style.animationDuration = Math.random() * 3 + 2 + 's';
        
        // Añadir corazón al body
        document.body.appendChild(heart);
        
        // Eliminar corazón después de la animación
        setTimeout(() => {
            heart.remove();
        }, 5000);
    }
    
    // Crear corazones cada 300ms
    setInterval(createHearts, 300);
    
    // Efecto para el botón "No"
    const btnNo = document.getElementById('btn-no');
    btnNo.addEventListener('mouseover', function() {
        // Mover el botón a una posición aleatoria
        const x = Math.random() * (window.innerWidth - this.offsetWidth);
        const y = Math.random() * (window.innerHeight - this.offsetHeight);
        
        this.style.position = 'absolute';
        this.style.left = x + 'px';
        this.style.top = y + 'px';
    });
    
    // Efecto para el botón "Sí"
    const btnYes = document.getElementById('btn-yes');
    const celebration = document.createElement('div');
    celebration.classList.add('celebration');
    celebration.innerHTML = '<div class="celebration-text">¡Gracias mi amor!<br>Te prometo no defraudarte ❤️</div>';
    document.body.appendChild(celebration);
    
    btnYes.addEventListener('click', function() {
        celebration.classList.add('show');
        
        // Crear más corazones para celebrar
        const celebrationHearts = setInterval(() => {
            createHearts();
            createHearts();
            createHearts();
        }, 100);
        
        // Detener después de 5 segundos
        setTimeout(() => {
            clearInterval(celebrationHearts);
        }, 5000);
    });
    
    // Permitir cerrar la celebración
    celebration.addEventListener('click', function() {
        this.classList.remove('show');
    });
});