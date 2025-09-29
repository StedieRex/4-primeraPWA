const CACHE_NAME = 'mi-pwa-v1';
const ARCHIVOS_CACHE = [
    '/',
    '/index.html',
    '/manifest.json',
    '/icono.png',
    '/estilos/estilos.css',
    '/estilos/fondoMetro.jpg',
    '/recursos/1.jpg',
    '/recursos/2.jpg',
    '/recursos/3.png',
    '/recursos/camara.png',
    '/app.js',
    '/README.MD'
];

// Instalación
self.addEventListener('install', (event) => {
    console.log('Service Worker instalándose');
    
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('Cache abierto');
                return cache.addAll(ARCHIVOS_CACHE);
            })
    );
});

// Activación
self.addEventListener('activate', (event) => {
    console.log('Service Worker activado');
    
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Eliminando cache viejo:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});

// Fetch (intercepta peticiones)
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                // Si encuentra en cache, lo devuelve
                if (response) {
                    return response;
                }
                
                // Si no está en cache, hace petición a red
                return fetch(event.request)
                    .then((response) => {
                        // Verifica si la respuesta es válida
                        if (!response || response.status !== 200 || response.type !== 'basic') {
                            return response;
                        }
                        
                        // Clona la respuesta para guardar en cache
                        const responseToCache = response.clone();
                        
                        caches.open(CACHE_NAME)
                            .then((cache) => {
                                cache.put(event.request, responseToCache);
                            });
                        
                        return response;
                    });
            })
    );
});