// Garde l'application sur l'appareil pour qu'elle s'ouvre sans connexion. Écrit dans le dossier fabriqué par `installable.ts`.
// Ne touche jamais aux plans : ils sont dans IndexedDB, pas dans ce cache.
const FICHIERS = [["assets/browser-CY7b9oqb.js","sha256-g6TvcUsUaGNWL/Ken9EDtregwJ2/7d3I5LSjpe0TNM8="],["assets/dpgf-ORCTHDun.js","sha256-uyO/Ot2Fwn858N0bKxx9ZV2E6CL7fCG6EM1FHnNG98U="],["assets/excel-BmbN_R2j.js","sha256-SLe3YLxMsk7T9q/9/6OFRmEYPAi++k734TyKiHTaNQ8="],["assets/index-ChUUgXL2.js","sha256-FPII685qKE9SN77FGStThk1HJZfr7fX1TTIJSW5aKj4="],["assets/index-INJBPB-N.css","sha256-GYKL51jKiVQM6OtElAG6CBPG8Y1UIggjwkmmQX+dTrs="],["assets/module-vide-DOwCrGXH.js","sha256-Fmvvlu+r409SWXmhpHr1jLvAnCxBLTNYOcK7hVE9LQ4="],["assets/pdf-kNgiA6Tf.js","sha256-O/7k5aJTbhYbWr7FyFq0D8u8/GMmjyOrAo1U/Z/PDAE="],["assets/scene-CJm0n9di.js","sha256-pzi9oNfFh04sMpL0l6WVbm2+8f1lvgGoT568PXVGcPg="],["icones/apple-touch-icon.png","sha256-dk5DXwz6uYcIH0RJK0dIOn6pX7VdD57ZM9I3oQ4S+Mk="],["icones/icone-192.png","sha256-G3Q4oPHSfNgEinAxHy6F2SOu6ANqcZlJbX90cfTXYGw="],["icones/icone-512.png","sha256-VOBOvAd+LQURIKlydidfCOPYqMUn+yIq9CUuj4R9EFs="],["icones/icone.svg","sha256-X7aAkQ86iE0dfWId8Fttu28d8hT8U0PKH/GVjyYeq0U="],["./","sha256-CY4/p3d8nMrVUwqekpJHmvLOygXckMXpSS7wmuPUF/w="],["manifest.webmanifest","sha256-X6Ae5jlK5JXW1mTDyp97GHxb+zv8onr/4NCvBAxZsIY="]];
const PREFIXE = 'kab-design-';
const CACHE = PREFIXE + 'c3a7fe7c9254';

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
