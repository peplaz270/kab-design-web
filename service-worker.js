// Garde l'application sur l'appareil pour qu'elle s'ouvre sans connexion. Écrit dans le dossier fabriqué par `installable.ts`.
// Ne touche jamais aux plans : ils sont dans IndexedDB, pas dans ce cache.
const FICHIERS = [["assets/browser-CY7b9oqb.js","sha256-g6TvcUsUaGNWL/Ken9EDtregwJ2/7d3I5LSjpe0TNM8="],["assets/dpgf-B7KheRLb.js","sha256-COMxHHDu+ya3bq8G2nPL2MAQx9PMuc8BqhDzN3Rm7Bg="],["assets/excel-DmLH7ycg.js","sha256-3Jauhn77F7ZTTO9moA9JXEa69b9mTc8yAtHoT61dPU0="],["assets/index-CKT7EakP.css","sha256-sOD2nnOQtE3lu+emo8CZGVnSisBvSKjGKQekBR49yNs="],["assets/index-DhvGPcE1.js","sha256-cbKX9UvAGfT69DjeFDDKgvAoedQV4cBB/GBEvG02oB8="],["assets/jbig2-BUnLb-NU.wasm","sha256-Rm9FwqYaaYFS+1QAwn5W/yzrc9y3H94/w2alAjCOqrA="],["assets/module-vide-DOwCrGXH.js","sha256-Fmvvlu+r409SWXmhpHr1jLvAnCxBLTNYOcK7hVE9LQ4="],["assets/openjpeg-HvMz5KIw.wasm","sha256-fqSysEYTNwrU6cEWLadQzIi0sXbqwNDBZLPK/yP8CkY="],["assets/pdf-Dkmw_G0e.js","sha256-OZ8qa3TCb7q0Ms6S4iB98JS+wJtIxaU955KFsgfO4bs="],["assets/pdf-UBUs9YTA.js","sha256-5wiZ+l3iIsA7UjpetwhNMH9QsF3T/BCXmph3CImyfLk="],["assets/pdf.worker-CbGkrWXh.js","sha256-DbgiaG8m83bKTPITK3ezrUp32s2lWn86nGSNlQic5+k="],["assets/scene-D47AiBG3.js","sha256-Sm38OB3zAeQ4AfltAaVYnbzh0m+JxvNCXwrBwapOY7M="],["icones/apple-touch-icon.png","sha256-dk5DXwz6uYcIH0RJK0dIOn6pX7VdD57ZM9I3oQ4S+Mk="],["icones/icone-192.png","sha256-G3Q4oPHSfNgEinAxHy6F2SOu6ANqcZlJbX90cfTXYGw="],["icones/icone-512.png","sha256-VOBOvAd+LQURIKlydidfCOPYqMUn+yIq9CUuj4R9EFs="],["icones/icone.svg","sha256-X7aAkQ86iE0dfWId8Fttu28d8hT8U0PKH/GVjyYeq0U="],["./","sha256-KfLd+1d/ia2LhXztXqCMRRxBmug/AiwjKR8R+mHmlDk="],["manifest.webmanifest","sha256-X6Ae5jlK5JXW1mTDyp97GHxb+zv8onr/4NCvBAxZsIY="]];
const PREFIXE = 'kab-design-';
const CACHE = PREFIXE + '98eb0ab1791e';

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

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const cherche = request.mode === 'navigate' ? './' : request;
  e.respondWith(caches.open(CACHE).then((cache) => cache.match(cherche, { ignoreSearch: true })).then((garde) => garde ?? fetch(request)));
});
