// Service worker de Movimente.
//
// Estrategia: SIEMPRE red primero, caché solo como red de emergencia.
// Es a propósito. La alternativa (caché primero) es más rápida pero deja a
// los socios clavados en una versión vieja después de cada deploy, y eso en
// un gimnasio se ve como "la app está rota". Acá el caché sirve nada más
// para que la app abra cuando el wifi del gimnasio se cae.

const CACHE = 'movimente-v1'

// Lo mínimo para que la app arranque sin internet.
const ESENCIALES = [
  '/',
  '/manifest.webmanifest',
  '/icon-192.png',
  '/icon-512.png',
  '/apple-touch-icon.png',
  '/favicon-32.png',
]

self.addEventListener('install', (evento) => {
  evento.waitUntil(
    caches
      .open(CACHE)
      // Si alguno falla no queremos que se caiga la instalación entera.
      .then((cache) => Promise.allSettled(ESENCIALES.map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((nombres) =>
        Promise.all(nombres.filter((n) => n !== CACHE).map((n) => caches.delete(n)))
      )
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (evento) => {
  const { request } = evento

  // Solo lecturas del propio sitio. Las llamadas a Supabase y las fotos de
  // ejercicios viven en otros dominios y no se tocan: los datos del socio
  // nunca se guardan en el caché del navegador.
  if (request.method !== 'GET') return
  if (new URL(request.url).origin !== self.location.origin) return

  evento.respondWith(
    fetch(request)
      .then((respuesta) => {
        if (respuesta && respuesta.ok) {
          const copia = respuesta.clone()
          caches.open(CACHE).then((cache) => cache.put(request, copia))
        }
        return respuesta
      })
      .catch(async () => {
        const guardada = await caches.match(request)
        if (guardada) return guardada
        // Al navegar sin internet, mostramos la app igual: es una SPA y el
        // ruteo lo resuelve React una vez cargada.
        if (request.mode === 'navigate') {
          const inicio = await caches.match('/')
          if (inicio) return inicio
        }
        return Response.error()
      })
  )
})
