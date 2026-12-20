const version="stillwave-app-4a5f6b912abc7c",assets=["/assets/__vite-browser-external-2Rfymejn.js","/assets/depth.worker-CoZ3CEUo.js","/assets/dm-sans-latin-wght-normal-Xz1IZZA0.woff2","/assets/index-CBhSOu9q.css","/assets/index-SfcODMC2.js","/assets/mediabunny-aac-encoder-CkZHDhzd.js","/assets/newsreader-latin-standard-normal-s-izfB6B.woff2","/assets/src-Csn0DnrH.js","/cello/A2.mp3","/cello/C2.mp3","/cello/C3.mp3","/cello/E3.mp3","/cello/F2.mp3","/guitar-acoustic/A3.mp3","/guitar-acoustic/A4.mp3","/guitar-acoustic/C3.mp3","/guitar-acoustic/C4.mp3","/guitar-acoustic/C5.mp3","/guitar-acoustic/E3.mp3","/guitar-acoustic/E4.mp3","/guitar-acoustic/G3.mp3","/guitar-acoustic/G4.mp3","/icon-192.png","/icon-512.png","/icon.svg","/index.html","/licenses.txt","/manifest.webmanifest","/photos/alpine.jpg","/photos/mumbai.jpg","/photos/sunset.jpg","/piano/A3.mp3","/piano/A4.mp3","/piano/A5.mp3","/piano/C3.mp3","/piano/C4.mp3","/piano/C5.mp3","/piano/C6.mp3","/piano/Ds3.mp3","/piano/Ds4.mp3","/piano/Ds5.mp3","/piano/Fs3.mp3","/piano/Fs4.mp3","/piano/Fs5.mp3","/violin/A3.mp3","/violin/A4.mp3","/violin/C4.mp3","/violin/C5.mp3","/violin/E4.mp3","/violin/E5.mp3","/violin/G4.mp3"];
const base = new URL('./', self.location.href).pathname
// The build injects a content hash and a list of static assets.
// Avoid caching uploaded images, generated audio or responses from other hosts.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(version)
      .then((cache) =>
        cache.addAll(assets.map((path) => new Request(base + path.slice(1), { cache: 'reload' }))),
      ),
  )
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (key.startsWith('stillwave-app-') && key !== version) await caches.delete(key)
      }
      await self.clients.claim()
    })(),
  )
})
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)
  if (url.origin !== self.location.origin || event.request.method !== 'GET') return
  if (url.pathname === base.slice(0, -1)) url.pathname = base
  if (!url.pathname.startsWith(base)) return
  const path = '/' + (url.pathname.slice(base.length) || 'index.html')
  if (!assets.includes(path) && !/^\/assets\/ort-[\w.-]+\.wasm$/.test(path)) return
  event.respondWith(
    (async () => {
      const cache = await caches.open(version)
      const cached = await cache.match(base + path.slice(1))
      if (cached) return cached
      const result = await fetch(event.request)
      if (result.ok && result.status === 200) await cache.put(base + path.slice(1), result.clone())
      return result
    })(),
  )
})
