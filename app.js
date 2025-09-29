/*----------- MANEJO DE GALERIA -----------*/
// manejo de botones y galeria
let currentImageIndex = 0;
const images = document.querySelectorAll('.gallery img');
const totalImages = (images.length) - 1;

document.getElementById('nextBtn').addEventListener('click', () => {
    images[currentImageIndex].classList.remove('active');
    currentImageIndex = (currentImageIndex + 1) % totalImages;
    images[currentImageIndex].classList.add('active');
});

document.getElementById('prevBtn').addEventListener('click', () => {
    images[currentImageIndex].classList.remove('active');
    currentImageIndex = (currentImageIndex - 1 + totalImages) % totalImages;
    images[currentImageIndex].classList.add('active');
});

/*----------- USO DE PWA -----------*/

// Registrar el Service Worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', async () => {
        try {
            const registration = await navigator.serviceWorker.register('sw.js');
            console.log('Service Worker registrado correctamente');
        } catch (error) {
            console.log('Error al registrar Service Worker:', error);
        }
    });
}

// Detectar estado de conexión
window.addEventListener('online', () => {
    document.getElementById('status').textContent = 'Conectado a internet';
    document.getElementById('status').style.color = 'green';
});

window.addEventListener('offline', () => {
    document.getElementById('status').textContent = 'Modo offline';
    document.getElementById('status').style.color = 'red';
});

// Manejar la instalación
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    document.getElementById('installPrompt').style.display = 'block';
});

function instalarApp() {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === 'accepted') {
                console.log('Usuario aceptó la instalación');
            }
            deferredPrompt = null;
            document.getElementById('installPrompt').style.display = 'none';
        });
    }
}

function cerrarPrompt() {
    document.getElementById('installPrompt').style.display = 'none';
}

function agregarPantallaInicio() {
    if (deferredPrompt) {
        instalarApp();
    } else {
        alert('Usa el menú de tu navegador para "Agregar a pantalla de inicio"');
    }
}