// Garde l'application sur l'appareil pour qu'elle s'ouvre sans connexion. Écrit dans le dossier fabriqué par `installable.ts`.
// Ne touche jamais aux plans : ils sont dans IndexedDB, pas dans ce cache.
const FICHIERS = [["assets/CYZ2qwst/eng.traineddata","sha256-RbTLNGckrBd08cNvQvGCuIe82yjr5j5v/5CsQfP8/5E="],["assets/browser-CY7b9oqb.js","sha256-g6TvcUsUaGNWL/Ken9EDtregwJ2/7d3I5LSjpe0TNM8="],["assets/dpgf-BvknpHbS.js","sha256-08XUxQPrr52SPUi5YP0g8rN3yNTHeeXD7ksO5EdjgPE="],["assets/excel-C1kOm9oh.js","sha256-O7o4/06lNFC2Emzv/m3AXxGCNZjlqS/GP14D+NZ7e70="],["assets/index-QEaP8FAy.js","sha256-+c+eTkCbsLzKx6sWOune54vF+aSc6nMHVQspXbmYLrc="],["assets/index-SWS5IPit.css","sha256-tgdOsxT1hrodfrNXdYrqSaSunp98YMOGJAnWTrVvIZc="],["assets/jbig2-BUnLb-NU.wasm","sha256-Rm9FwqYaaYFS+1QAwn5W/yzrc9y3H94/w2alAjCOqrA="],["assets/lire-cotes-Cd4WFiPw.js","sha256-3RGx9/H+Rt0IDxOdfMczcNN/httPAllg6OuTqZMfDXY="],["assets/module-vide-DOwCrGXH.js","sha256-Fmvvlu+r409SWXmhpHr1jLvAnCxBLTNYOcK7hVE9LQ4="],["assets/openjpeg-HvMz5KIw.wasm","sha256-fqSysEYTNwrU6cEWLadQzIi0sXbqwNDBZLPK/yP8CkY="],["assets/pdf-D8VqW2fi.js","sha256-0r9kHqUDAdT38hyqvReHSqD24ajXKhk1dVFoajiX6/k="],["assets/pdf-Dkmw_G0e.js","sha256-OZ8qa3TCb7q0Ms6S4iB98JS+wJtIxaU955KFsgfO4bs="],["assets/pdf.worker-CXUSfjbG.js","sha256-WLaduTB0f5WYIQKzIJqt0d39OuLQGCKh4NQViPQ5puo="],["assets/scene-pswWla3h.js","sha256-UDTivxJHdvfogGTG2AJf2Nz9E58bPfRgKBAPr8q2xts="],["assets/sofia-sans-semi-condensed-cyrillic-wght-normal-DVX2CV0j.woff2","sha256-WRpF85+LU+C8hCedXFoT8ewBMF8oSSKhunpkOZBgEMM="],["assets/sofia-sans-semi-condensed-greek-wght-normal-5cuivqT9.woff2","sha256-RHEziGePpldQ0+d/szzFHo3ZzyL7lWMVvEEpfp/8NhI="],["assets/sofia-sans-semi-condensed-latin-ext-wght-normal-D3eo18ck.woff2","sha256-Fik28dGkC/XGOzHdU9fZpqRANYnduhO3Bu37xGmVBQk="],["assets/sofia-sans-semi-condensed-latin-wght-normal-BH1OZgkZ.woff2","sha256-8A2QjCotDs+h8CsbsfaxTGi21jRoh2uwQytzFlI3HUo="],["assets/src-ClVlt6S3.js","sha256-vjdHj7/W8rYIV22zU16nolGbMx27tbpZ8sZNRUVCjW0="],["assets/tesseract-core-simd-lstm.wasm-D4IWHdQk.js","sha256-xYtGpMeWwLivzPd1kdW4dbaJa0XUArvOjKpvU2JEezg="],["assets/worker.min-32WLk7pY.js","sha256-V2t99+M5PhN+UYSTV8mttT/nrBu2m/oGzz1hUg8YLG0="],["icones/apple-touch-icon.png","sha256-dk5DXwz6uYcIH0RJK0dIOn6pX7VdD57ZM9I3oQ4S+Mk="],["icones/icone-192.png","sha256-G3Q4oPHSfNgEinAxHy6F2SOu6ANqcZlJbX90cfTXYGw="],["icones/icone-512.png","sha256-VOBOvAd+LQURIKlydidfCOPYqMUn+yIq9CUuj4R9EFs="],["icones/icone.svg","sha256-X7aAkQ86iE0dfWId8Fttu28d8hT8U0PKH/GVjyYeq0U="],["./","sha256-4mXVgwO47ENoDHcL6JYnY7sxyFZtomJqxSss1pK2nsE="],["manifest.webmanifest","sha256-X6Ae5jlK5JXW1mTDyp97GHxb+zv8onr/4NCvBAxZsIY="]];
const PREFIXE = 'kab-design-';
const CACHE = PREFIXE + 'f83bb1ab7644';

// Tout ou rien : un fichier manquant ou d'une autre version fait échouer l'installation, et l'ancienne version reste en place.
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FICHIERS.map(([url, integrity]) => new Request(url, { cache: 'reload', integrity })))));
});

// L'adresse est partagée avec d'autres applications : on n'efface que nos propres caches.
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((noms) => Promise.all(noms.filter((n) => n.startsWith(PREFIXE) && n !== CACHE).map((n) => caches.delete(n)))));
});

// La page donne le feu vert une fois le plan enregistré.
self.addEventListener('message', (e) => { if (e.data === 'activer') self.skipWaiting(); });

// Notification envoyée par la base (serveur/prevenir). iOS exige d'en montrer une à chaque réception.
self.addEventListener('push', (e) => {
  let m = {};
  try { m = e.data.json(); } catch { /* contenu illisible : on prévient quand même */ }
  e.waitUntil(self.registration.showNotification(m.titre || 'KAB Design', { body: m.texte || 'Un accord est attendu.', tag: m.cle, icon: './icones/icone-192.png', data: './#acces-accords' }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const adresse = new URL(e.notification.data, self.registration.scope).href;
  // L'application déjà ouverte est reprise telle quelle : le plan en cours n'est pas rechargé.
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then((l) => (l[0] ? l[0].focus().then((c) => c.postMessage('accords')) : self.clients.openWindow(adresse))));
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const cherche = request.mode === 'navigate' ? './' : request;
  e.respondWith(caches.open(CACHE).then((cache) => cache.match(cherche, { ignoreSearch: true })).then((garde) => garde ?? fetch(request)));
});
