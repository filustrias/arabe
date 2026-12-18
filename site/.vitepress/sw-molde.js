// Gerado por sw.ts no build: não editar docs/sw.js à mão.
const VERSAO = 'arabe-__VERSAO__'
const ARQUIVOS = __ARQUIVOS__

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(VERSAO).then(async (cache) => {
      // Um arquivo que falhe não impede os outros de ficarem guardados.
      await Promise.all(ARQUIVOS.map((f) => cache.add(new Request(f, { cache: 'reload' })).catch(() => {})))
      await self.skipWaiting()
    })
  )
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(nomes.filter((n) => n.startsWith('arabe-') && n !== VERSAO).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('message', (e) => {
  if (e.data === 'estado') {
    caches.open(VERSAO).then((c) => c.keys()).then((k) => e.source.postMessage({ estado: true, guardados: k.length, total: ARQUIVOS.length }))
  }
})

self.addEventListener('fetch', (e) => {
  const pedido = e.request
  const url = new URL(pedido.url)
  if (pedido.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith(new URL('./', location).pathname)) return

  // Páginas: tenta a internet primeiro (para ver o conteúdo novo) e, sem rede, usa a cópia.
  if (pedido.mode === 'navigate') {
    e.respondWith(
      fetch(pedido)
        .then((r) => {
          if (r.ok) caches.open(VERSAO).then((c) => c.put(pedido, r.clone()))
          return r
        })
        .catch(() =>
          caches.match(pedido, { ignoreSearch: true }).then((r) => r || caches.match(url.pathname.endsWith('/') ? './' : '404.html'))
        )
    )
    return
  }

  // Scripts, estilos, fontes e imagens têm o nome com hash: a cópia guardada vale.
  e.respondWith(caches.match(pedido, { ignoreSearch: true }).then((r) => r || fetch(pedido)))
})
