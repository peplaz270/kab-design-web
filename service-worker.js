// Garde l'application sur l'appareil pour qu'elle s'ouvre sans connexion. Écrit dans le dossier fabriqué par `installable.ts`.
// Ne touche jamais aux plans : ils sont dans IndexedDB, pas dans ce cache.
const FICHIERS = [["assets/CYZ2qwst/eng.traineddata","sha256-RbTLNGckrBd08cNvQvGCuIe82yjr5j5v/5CsQfP8/5E="],["assets/bois-D4DR9O3_.webp","sha256-I3bi3r2rXmGcembpOXukec+ABp0g3gfNJGiZpytCoKc="],["assets/browser-CY7b9oqb.js","sha256-g6TvcUsUaGNWL/Ken9EDtregwJ2/7d3I5LSjpe0TNM8="],["assets/chape-D4yU2--7.webp","sha256-809dadDMpAMEDWjLH711+XOCEWh8tq0nAoXkq6gCSik="],["assets/chape-relief-Chj0-UzW.webp","sha256-TRl9SUnmlwkFZW4ZGvGe9BwCwGzbb/ukvPj6SMvI+I0="],["assets/classeur-BvSqwRRd.js","sha256-2pa+pr2VyDHjvgo94EO9JY3G28IjguQVMIoXEsW7Z9c="],["assets/compte-rendu-D_Tjuu7U.js","sha256-zd5XPABmDRHLRGSYHOzevDjEuA0+qrUY7cXnfoNxHsc="],["assets/deplacements-KLgPikt_.js","sha256-Sj4RpDhl2ms1y6IJAXJhcp/Hqwz8Zi086n9OBFn6rFw="],["assets/devis-COdjz1y-.js","sha256-2MMyoNwOnEn+1AK3lTHhzy0QrpLbyFXGnFUggma3zSA="],["assets/dpgf-CHvWqF3O.js","sha256-HRc28+7FhfB3psR3MHXzYY1GYzH9L7qBugoAD0k/aqk="],["assets/ecorce-BFdP3led.webp","sha256-K3tv5OMTNX2pAZE4NckvCi85bqmxIJIbEn22TZXUmro="],["assets/ecrit-B1pO84wL.js","sha256-Oa0DVtNvcZ+Qfpp2zmhdsnWtwGi9wS2Rpjp/qCl85K0="],["assets/enduit-DTTHqv2l.webp","sha256-EBEllI72EJTx/lUCwBeYhiZYnT8D8xC/qBsIolzwez4="],["assets/enduit-relief-BeN4VNyh.webp","sha256-xD+0sQdOqMmj8YH3kO8zJngoOAcUqALJyiCNMPQOQRQ="],["assets/excel-BrpEzme0.js","sha256-JMkQM0QN/1lt0EwX0QN5QCemlfeA/8ZEADD9wJq+RYU="],["assets/feuilles-DIDOkHNt.webp","sha256-2FRmYiCEAFklGB62s7jszTjp3p20e57e+2UN9tOIdWk="],["assets/film-DGzol17c.js","sha256-kjAY3Q2gSo+ToyvVdUEw0nM+B+3XRRS1g4JG37TWVcs="],["assets/herbe-CcSDqbn0.webp","sha256-Kwr0IhlipVbRyyR83wzTmnmvM8rfKJpFFP1Q0lIuDJQ="],["assets/index-CGcYi1Oj.js","sha256-xOvVn6Xc4k7sLJgmubmwhpIYImB77ThQkZiS8dqk0UQ="],["assets/index-D3yJLxfq.css","sha256-UKcoyVDVXAgL6QtItBm+R4TbXTI3LLhCvP19YVgWyH8="],["assets/jbig2-BUnLb-NU.wasm","sha256-Rm9FwqYaaYFS+1QAwn5W/yzrc9y3H94/w2alAjCOqrA="],["assets/joints-DaCufKBY.js","sha256-Bj7FICJmIxLMWI3YLUsuijAByAC3iaePSSQRGsv4MPU="],["assets/lire-cotes-BJ0RwMye.js","sha256-hkeV5voXdcnCW4JD4xaZA+yq4o5dByHHdO7/4YZBr/w="],["assets/logo-BQZoGEPL.png","sha256-EdVqPNPATZlvc3sC15R2wUKxc7/SmjCq2ttUvEfNvvY="],["assets/module-vide-DOwCrGXH.js","sha256-Fmvvlu+r409SWXmhpHr1jLvAnCxBLTNYOcK7hVE9LQ4="],["assets/note-calcul-Dsr3p2ck.js","sha256-x4e5fDvJUBuVz0tQyNSDORP8at7lupVYmiWyjimS8AY="],["assets/openjpeg-HvMz5KIw.wasm","sha256-fqSysEYTNwrU6cEWLadQzIi0sXbqwNDBZLPK/yP8CkY="],["assets/page-CmiTVsU-.js","sha256-YQU7GFsJyAY7/NK63REKa6TcuQt8W63MxoEOUg4ffzQ="],["assets/pastille-6WOvjxt-.png","sha256-LsY/N1uqLeKW8G8CuL9WRbXx7e5TxeAYRqbX9gWGyYI="],["assets/pdf-Dkmw_G0e.js","sha256-OZ8qa3TCb7q0Ms6S4iB98JS+wJtIxaU955KFsgfO4bs="],["assets/pdf-o79adMr2.js","sha256-vPDOWWfwB8ZLZbEzfJpF1qomk62LI9GZxt8vpe+8h3k="],["assets/pdf.worker-BxJEwjYr.js","sha256-Xn8lDp6Zr48EfSlZskOP6uBLGlnqw0Lo+1ewECisekE="],["assets/pierre-FHjy1nkz.webp","sha256-R24cd2a9Cv6MQJCsdTR2D4V3Vjg6iTg57eWNaQ8ZZG8="],["assets/placage-C5FPLis1.webp","sha256-Hhl0oULUnvnknwMbWm5b08NDjqaM0LpJ9GioW0ZS3z8="],["assets/preparer-B4RDyaOb.js","sha256-S5aAlLDt2xi83mDjtDHMNAvmbU3uWxuscuVABNHwezE="],["assets/proces-verbal-Cz2wTB_5.js","sha256-IQ6Wij3k1CyFBk/lyG7Y2V5XWrGNh1WGzfJd5062uks="],["assets/realisations-aVySUpqI.js","sha256-kxVWWUYb0cPZ9qA2Nk9vUKruWApzn/iWvn7eTwKaRAk="],["assets/rolldown-runtime-DUjHZjTj.js","sha256-uIMv3fvA1UicoL9uJ9xvelmVaehqC5I3vX3aVuNpwMg="],["assets/scene-BjJ15GYV.js","sha256-WQVh+mhcr7eJec+729P5P6qYMEL8ikJgMlkh7tF3Bm0="],["assets/sofia-sans-semi-condensed-cyrillic-wght-normal-DVX2CV0j.woff2","sha256-WRpF85+LU+C8hCedXFoT8ewBMF8oSSKhunpkOZBgEMM="],["assets/sofia-sans-semi-condensed-greek-wght-normal-5cuivqT9.woff2","sha256-RHEziGePpldQ0+d/szzFHo3ZzyL7lWMVvEEpfp/8NhI="],["assets/sofia-sans-semi-condensed-latin-ext-wght-normal-D3eo18ck.woff2","sha256-Fik28dGkC/XGOzHdU9fZpqRANYnduhO3Bu37xGmVBQk="],["assets/sofia-sans-semi-condensed-latin-wght-normal-BH1OZgkZ.woff2","sha256-8A2QjCotDs+h8CsbsfaxTGi21jRoh2uwQytzFlI3HUo="],["assets/src-DWDuPnTx.js","sha256-JRkHPeSxo2rgbJK8gsPdytApY94rut/nnPQiMf92MOs="],["assets/terre-C8taOHLE.webp","sha256-so995i6sbEeScevgXfTcsr8v10F5ik5DV9GmP289Be4="],["assets/tesseract-core-simd-lstm.wasm-D4IWHdQk.js","sha256-xYtGpMeWwLivzPd1kdW4dbaJa0XUArvOjKpvU2JEezg="],["assets/tissu-Cl1-MqsI.webp","sha256-n+SjguXv2pJ7IkGKYYE+VtZB4At5nZq5j/ORozRpVlg="],["assets/tissu-relief-DcwBuL_m.webp","sha256-z22Lrazlgj7GfgwZOuxrcBhaX+PAWHBU2NrRBTXvNNQ="],["assets/video-BXKq0K-u.js","sha256-0ElqM6NLFobo9Rm7yeI//tpMvP5RIxfQI35jWfw0HUc="],["assets/worker.min-32WLk7pY.js","sha256-V2t99+M5PhN+UYSTV8mttT/nrBu2m/oGzz1hUg8YLG0="],["icones/apple-touch-icon.png","sha256-9j3seFMMsWavTRkrUMxCfC/E4J8gMEVxSzD9cuXdQTM="],["icones/icone-192.png","sha256-FTnBOogYJKVGF2SreN+4kvCxCCKDQrPvCarfVWxCYW4="],["icones/icone-512.png","sha256-hO1uwdoCL08OurPtDCdBgqDOudCu9agUx1t8wBnZaLM="],["icones/icone-masque-512.png","sha256-vqlDcXHn8BskpUKOR5H6R4/ffW+1dDAhZhC0ED1eIKY="],["./","sha256-754zkygsBCZHotWa6vRGIMt50jsdk9mneGjFKztpE/k="],["manifest.webmanifest","sha256-yY7ZcAWbZEwHzxxkURK/S09SkCvv3C/5oGXeUOcJHh0="]];
const PREFIXE = 'kab-design-';
const CACHE = PREFIXE + '83844c3488fe';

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
