document.addEventListener('DOMContentLoaded', function () {
    // Menú activo
    const enlaces = document.querySelectorAll('.nav-link');
    const ruta = window.location.pathname.split('/').pop();
    enlaces.forEach(e => {
        e.classList.remove('active');
        if(e.getAttribute('href') === ruta || (ruta === '' && e.getAttribute('href') === 'index.html')) {
            e.classList.add('active');
        }
    });

    // Cambiar contenido — Perfil
    const btnAmpliar = document.getElementById('btn-ampliar');
    const textoPerfil = document.getElementById('texto-perfil');
    const habilidades = document.getElementById('habilidades');
    if (btnAmpliar) {
        let abierto = false;
        btnAmpliar.addEventListener('click', () => {
            if(!abierto) {
                textoPerfil.innerHTML = `<p>Soy <strong>José Natan Melgar Osinaga</strong>, CI 9801056, 20 años. Estudiante de Ingeniería en Programación con gran interés en el desarrollo de software.</p>`;
                habilidades?.classList.remove('d-none');
                btnAmpliar.textContent = 'Ocultar detalles';
            } else {
                textoPerfil.textContent = 'Estudiante de Ingeniería en Programación. Apasionado por el desarrollo de software y la creación de soluciones tecnológicas.';
                habilidades?.classList.add('d-none');
                btnAmpliar.textContent = 'Ver más detalles';
            }
            abierto = !abierto;
        });
    }

    // Resaltar tarjeta
    const btnResaltar = document.getElementById('resaltar-seccion');
    const tarjeta = document.getElementById('tarjeta-datos');
    if (btnResaltar && tarjeta) {
        let resaltado = false;
        btnResaltar.addEventListener('click', () => {
            tarjeta.classList.toggle('resaltado', !resaltado);
            btnResaltar.textContent = resaltado ? 'Resaltar información' : 'Quitar resaltado';
            resaltado = !resaltado;
        });
    }

    // Cambiar imagen
    const btnFoto = document.getElementById('cambiar-foto');
    const foto = document.getElementById('foto-perfil');
    if (btnFoto && foto) {
        let cambiada = false;
        btnFoto.addEventListener('click', () => {
            foto.setAttribute('src', cambiada ? 'foto.png' : 'foto.png');
            foto.setAttribute('alt', cambiada ? 'Foto de José Natan' : 'Imagen alternativa');
            btnFoto.textContent = cambiada ? 'Cambiar imagen' : 'Restaurar imagen';
            cambiada = !cambiada;
        });
    }

    // Copiar correo
    const btnCopiar = document.getElementById('copiar-correo');
    const correo = document.getElementById('link-correo');
    if (btnCopiar && correo) {
        btnCopiar.onclick = function () {
            navigator.clipboard.writeText(correo.textContent).then(() => {
                this.textContent = '✓ Copiado';
                setTimeout(() => this.textContent = 'Copiar', 2500);
            });
        };
    }

    // Agregar experiencia
    const btnExp = document.getElementById('agregar-experiencia');
    const listaExp = document.getElementById('lista-experiencia');
    if (btnExp && listaExp) {
        btnExp.addEventListener('click', () => {
            const li = document.createElement('li');
