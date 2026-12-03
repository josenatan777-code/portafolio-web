// Efecto de botón en la parte inferior
const boton = document.getElementById('boton');
const mensaje = document.getElementById('mensaje');

boton.addEventListener('click', function() {
    mensaje.textContent = '✅ ¡Perfecto! Ya tienes tu guía lista. Ahora practica con tus propios proyectos.';
    mensaje.style.transition = 'opacity 0.5s';
});

// Desplazamiento suave al hacer clic en los enlaces del menú
const enlaces = document.querySelectorAll('nav a');

enlaces.forEach(enlace => {
    enlace.addEventListener('click', function(e) {
        e.preventDefault();
        const seccionId = this.getAttribute('href');
        const seccion = document.querySelector(seccionId);
        
        seccion.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

// Mensaje de bienvenida en consola
console.log('='.repeat(50));
console.log('🚀 Guía de Git y GitHub cargada correctamente');
console.log('¡Feliz aprendizaje!');
console.log('='.repeat(50));
