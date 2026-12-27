// Garde l'application sur l'appareil pour qu'elle s'ouvre sans connexion. Écrit dans le dossier fabriqué par `installable.ts`.
// Ne touche jamais aux plans : ils sont dans IndexedDB, pas dans ce cache.
const FICHIERS = [["assets/CYZ2qwst/eng.traineddata","sha256-RbTLNGckrBd08cNvQvGCuIe82yjr5j5v/5CsQfP8/5E="],["assets/bois-D4DR9O3_.webp","sha256-I3bi3r2rXmGcembpOXukec+ABp0g3gfNJGiZpytCoKc="],["assets/browser-CY7b9oqb.js","sha256-g6TvcUsUaGNWL/Ken9EDtregwJ2/7d3I5LSjpe0TNM8="],["assets/chape-D4yU2--7.webp","sha256-809dadDMpAMEDWjLH711+XOCEWh8tq0nAoXkq6gCSik="],["assets/chape-relief-Chj0-UzW.webp","sha256-TRl9SUnmlwkFZW4ZGvGe9BwCwGzbb/ukvPj6SMvI+I0="],["assets/classeur-BwuHhIGp.js","sha256-GRJ182lY+gtYqNOpYY33kS+xgM/7H3utGWzPOXmyc2o="],["assets/compte-rendu-BLrQvTGn.js","sha256-/WXJUvnl9DaR2Xd6U/+sPQiuG8DhG0Htuzar3X/qB6E="],["assets/deplacements-BAJ2mJjI.js","sha256-DN5rWHbuz5b7nTgUp5XR9Jd13WxN0TeMqgqM5lwVR0Y="],["assets/devis-4zoHkwe8.js","sha256-YF7WEP8MvmBAaqg99NSgRJVK8MundtB0Zlo0zJWfyqs="],["assets/dpgf-CW_398oA.js","sha256-0gCDhg0aG1LqFtulckrxulEweVzIdN2qtqnHrev1kZA="],["assets/ecorce-BFdP3led.webp","sha256-K3tv5OMTNX2pAZE4NckvCi85bqmxIJIbEn22TZXUmro="],["assets/ecrit-CuJBf-xP.js","sha256-y07aQrZRioMx8fKrGVVvJ2VuAcfgDVttDTJSZ+gxuw4="],["assets/enduit-DTTHqv2l.webp","sha256-EBEllI72EJTx/lUCwBeYhiZYnT8D8xC/qBsIolzwez4="],["assets/enduit-relief-BeN4VNyh.webp","sha256-xD+0sQdOqMmj8YH3kO8zJngoOAcUqALJyiCNMPQOQRQ="],["assets/excel-Y5Ofhht2.js","sha256-pnaydVio90PdTscOGh5nkJgmllW+yLKLK5jKK2lPKxg="],["assets/feuilles-DIDOkHNt.webp","sha256-2FRmYiCEAFklGB62s7jszTjp3p20e57e+2UN9tOIdWk="],["assets/film-Dwb-mDS2.js","sha256-3Q9cRaVXetqCLFdkyYBi6yKipMQ4/tfTCI6xqj4+caE="],["assets/herbe-CcSDqbn0.webp","sha256-Kwr0IhlipVbRyyR83wzTmnmvM8rfKJpFFP1Q0lIuDJQ="],["assets/index-D3yJLxfq.css","sha256-UKcoyVDVXAgL6QtItBm+R4TbXTI3LLhCvP19YVgWyH8="],["assets/index-D8-XHJ5-.js","sha256-a3phGUB4soltF9Xj8mR5F4hC1NDtB6yq1heQzwVUe+o="],["assets/jbig2-BUnLb-NU.wasm","sha256-Rm9FwqYaaYFS+1QAwn5W/yzrc9y3H94/w2alAjCOqrA="],["assets/joints-k2Y7qzq2.js","sha256-Y4QBIG39Yx0/sGAKF1FtGCua9P22hVawyEk3L3lEZ+k="],["assets/lire-cotes-DQK_yAPx.js","sha256-mfDSDhzX2WCcw2OxpUJjoN8yTtPcEcgBKQSz68JHIzU="],["assets/logo-BQZoGEPL.png","sha256-EdVqPNPATZlvc3sC15R2wUKxc7/SmjCq2ttUvEfNvvY="],["assets/logo-ClMVBfnt.js","sha256-mpBZ55lQwqsmKGlvIUqyNNQ96HvzQzx2vlVIJTf1+g4="],["assets/module-vide-DOwCrGXH.js","sha256-Fmvvlu+r409SWXmhpHr1jLvAnCxBLTNYOcK7hVE9LQ4="],["assets/note-calcul-B_YWZsa7.js","sha256-Z+5slxk1WS2HJSsRtm9WQ0dGmyYzO2ivP12FyP+UT/w="],["assets/openjpeg-HvMz5KIw.wasm","sha256-fqSysEYTNwrU6cEWLadQzIi0sXbqwNDBZLPK/yP8CkY="],["assets/page-CmiTVsU-.js","sha256-YQU7GFsJyAY7/NK63REKa6TcuQt8W63MxoEOUg4ffzQ="],["assets/pastille-6WOvjxt-.png","sha256-LsY/N1uqLeKW8G8CuL9WRbXx7e5TxeAYRqbX9gWGyYI="],["assets/pdf-Dkmw_G0e.js","sha256-OZ8qa3TCb7q0Ms6S4iB98JS+wJtIxaU955KFsgfO4bs="],["assets/pdf-wHIPSL31.js","sha256-rX7XMArcZIGY0pD9SQRwazM5wTvbmOUylYe/S4uogvo="],["assets/pdf.worker-xRiamydd.js","sha256-c2c4zJFsrmv3HCBmAL5XzpRqXS2Q9W3eGwS8s6yHU/U="],["assets/pierre-FHjy1nkz.webp","sha256-R24cd2a9Cv6MQJCsdTR2D4V3Vjg6iTg57eWNaQ8ZZG8="],["assets/placage-C5FPLis1.webp","sha256-Hhl0oULUnvnknwMbWm5b08NDjqaM0LpJ9GioW0ZS3z8="],["assets/preparer-BgSz4st4.js","sha256-2fTsUdDRS0DgEH8n80xLmobfZ8wXDKNWrzpwPKNbpas="],["assets/proces-verbal-D8Y9ZAGb.js","sha256-7A2kGynlzH5JaZOmrhgNR0LykujGEpPKaCJtrK4z/Ik="],["assets/realisations-DDWVb5A6.js","sha256-yFvG5Le3S4CqHsv3F13vlO9Ls5wFgmU16wTztIAkUMQ="],["assets/rolldown-runtime-DUjHZjTj.js","sha256-uIMv3fvA1UicoL9uJ9xvelmVaehqC5I3vX3aVuNpwMg="],["assets/scene-DQQvISi8.js","sha256-+QEoOn9+nhp7tRdg/U35lYSx9qF94kVoaXThBbiXJyU="],["assets/sofia-sans-semi-condensed-cyrillic-wght-normal-DVX2CV0j.woff2","sha256-WRpF85+LU+C8hCedXFoT8ewBMF8oSSKhunpkOZBgEMM="],["assets/sofia-sans-semi-condensed-greek-wght-normal-5cuivqT9.woff2","sha256-RHEziGePpldQ0+d/szzFHo3ZzyL7lWMVvEEpfp/8NhI="],["assets/sofia-sans-semi-condensed-latin-ext-wght-normal-D3eo18ck.woff2","sha256-Fik28dGkC/XGOzHdU9fZpqRANYnduhO3Bu37xGmVBQk="],["assets/sofia-sans-semi-condensed-latin-wght-normal-BH1OZgkZ.woff2","sha256-8A2QjCotDs+h8CsbsfaxTGi21jRoh2uwQytzFlI3HUo="],["assets/src-DWDuPnTx.js","sha256-JRkHPeSxo2rgbJK8gsPdytApY94rut/nnPQiMf92MOs="],["assets/terre-C8taOHLE.webp","sha256-so995i6sbEeScevgXfTcsr8v10F5ik5DV9GmP289Be4="],["assets/tesseract-core-simd-lstm.wasm-D4IWHdQk.js","sha256-xYtGpMeWwLivzPd1kdW4dbaJa0XUArvOjKpvU2JEezg="],["assets/tissu-Cl1-MqsI.webp","sha256-n+SjguXv2pJ7IkGKYYE+VtZB4At5nZq5j/ORozRpVlg="],["assets/tissu-relief-DcwBuL_m.webp","sha256-z22Lrazlgj7GfgwZOuxrcBhaX+PAWHBU2NrRBTXvNNQ="],["assets/video-BXKq0K-u.js","sha256-0ElqM6NLFobo9Rm7yeI//tpMvP5RIxfQI35jWfw0HUc="],["assets/worker.min-32WLk7pY.js","sha256-V2t99+M5PhN+UYSTV8mttT/nrBu2m/oGzz1hUg8YLG0="],["icones/apple-touch-icon.png","sha256-9j3seFMMsWavTRkrUMxCfC/E4J8gMEVxSzD9cuXdQTM="],["icones/icone-192.png","sha256-FTnBOogYJKVGF2SreN+4kvCxCCKDQrPvCarfVWxCYW4="],["icones/icone-512.png","sha256-hO1uwdoCL08OurPtDCdBgqDOudCu9agUx1t8wBnZaLM="],["icones/icone-masque-512.png","sha256-vqlDcXHn8BskpUKOR5H6R4/ffW+1dDAhZhC0ED1eIKY="],["./","sha256-SM1w+p7O1b4SWubZjf2NHJVrbAgT0m1A1pSqycdEXdc="],["manifest.webmanifest","sha256-yY7ZcAWbZEwHzxxkURK/S09SkCvv3C/5oGXeUOcJHh0="]];
const PREFIXE = 'kab-design-';
const CACHE = PREFIXE + 'f0a076dd951c';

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
  e.waitUntil(self.registration.showNotification(m.titre || 'KAB Design', { body: m.texte || 'Un accord est attendu.', tag: m.cle, icon: './icones/icone-192.png', data: m.lien === 'catalogue' ? 'catalogue' : 'acces-accords' }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  // Une notification reçue avant une mise à jour porte encore l'ancienne forme, « ./#… ».
  const adresse = new URL(`./#${String(e.notification.data).replace('./#', '')}`, self.registration.scope).href;
  // L'application déjà ouverte est reprise telle quelle : le plan en cours n'est pas rechargé.
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then((l) => (l[0] ? l[0].focus().then((c) => c.postMessage(e.notification.data === 'catalogue' ? 'catalogue' : 'accords')) : self.clients.openWindow(adresse))));
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const cherche = request.mode === 'navigate' ? './' : request;
  e.respondWith(caches.open(CACHE).then((cache) => cache.match(cherche, { ignoreSearch: true })).then((garde) => garde ?? fetch(request)));
});
