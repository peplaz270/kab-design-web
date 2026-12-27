// Garde l'application sur l'appareil pour qu'elle s'ouvre sans connexion. Écrit dans le dossier fabriqué par `installable.ts`.
// Ne touche jamais aux plans : ils sont dans IndexedDB, pas dans ce cache.
const FICHIERS = [["assets/CYZ2qwst/eng.traineddata","sha256-RbTLNGckrBd08cNvQvGCuIe82yjr5j5v/5CsQfP8/5E="],["assets/bois-D4DR9O3_.webp","sha256-I3bi3r2rXmGcembpOXukec+ABp0g3gfNJGiZpytCoKc="],["assets/browser-CY7b9oqb.js","sha256-g6TvcUsUaGNWL/Ken9EDtregwJ2/7d3I5LSjpe0TNM8="],["assets/chape-D4yU2--7.webp","sha256-809dadDMpAMEDWjLH711+XOCEWh8tq0nAoXkq6gCSik="],["assets/chape-relief-Chj0-UzW.webp","sha256-TRl9SUnmlwkFZW4ZGvGe9BwCwGzbb/ukvPj6SMvI+I0="],["assets/classeur-BvSqwRRd.js","sha256-2pa+pr2VyDHjvgo94EO9JY3G28IjguQVMIoXEsW7Z9c="],["assets/compte-rendu-dzuaIjIa.js","sha256-/l8SxrBEGHSDYfdPbSdsFWib7S8i7UpBORde+lhHgc8="],["assets/deplacements-DagWmkvU.js","sha256-rIIj0lcdhQWR8Zg7+jNpJpaXKouEtUqJgq9WcorLjX8="],["assets/devis-ugfTZRdh.js","sha256-PmR0/Ewq7vtH5Yg41ugI2JJ6jSLztDV4EmoVH5AkUEE="],["assets/dpgf-Bs7NFyWM.js","sha256-Z8eqHwJqVPRv+pWvUZ0godMjo7JdShKk6FHXAeVb7qo="],["assets/ecorce-BFdP3led.webp","sha256-K3tv5OMTNX2pAZE4NckvCi85bqmxIJIbEn22TZXUmro="],["assets/ecrit-Cx97hUrJ.js","sha256-e5JS5AT6KCCWda7Ptb/7ze2x63TpEPDqg4LIDOkjlU4="],["assets/enduit-DTTHqv2l.webp","sha256-EBEllI72EJTx/lUCwBeYhiZYnT8D8xC/qBsIolzwez4="],["assets/enduit-relief-BeN4VNyh.webp","sha256-xD+0sQdOqMmj8YH3kO8zJngoOAcUqALJyiCNMPQOQRQ="],["assets/excel-Dce-YGDG.js","sha256-5kuoq5+6P8+DHgYuk8Ez1WPa431HkygnjaHtzv5CjPk="],["assets/feuilles-DIDOkHNt.webp","sha256-2FRmYiCEAFklGB62s7jszTjp3p20e57e+2UN9tOIdWk="],["assets/film-DBF95IvZ.js","sha256-RtjySXIm6r+O4gau+r2jsTGshLjOxSsHrDzHhQ7bQSw="],["assets/herbe-CcSDqbn0.webp","sha256-Kwr0IhlipVbRyyR83wzTmnmvM8rfKJpFFP1Q0lIuDJQ="],["assets/index-06XMlMaI.css","sha256-LJaEFVgUpCVhrJYtMEhMZSGsgh97fREowpZPYbq244I="],["assets/index-CCtUXxUQ.js","sha256-4x+aLLNe5wqfH6KQX78AlwXPnn7pVqJD80GyKeaxhtc="],["assets/jbig2-BUnLb-NU.wasm","sha256-Rm9FwqYaaYFS+1QAwn5W/yzrc9y3H94/w2alAjCOqrA="],["assets/joints-CUVH3jnB.js","sha256-+IjXYHrrbp8YO84sJ2tqkq9HLcibrI9wqUYv7odUJP8="],["assets/lire-cotes-gAS3HnPI.js","sha256-C70E8u5ZPuROf8atqrHTYI6NR3TuueDfa7o+LYudbDY="],["assets/logo-BQZoGEPL.png","sha256-EdVqPNPATZlvc3sC15R2wUKxc7/SmjCq2ttUvEfNvvY="],["assets/module-vide-DOwCrGXH.js","sha256-Fmvvlu+r409SWXmhpHr1jLvAnCxBLTNYOcK7hVE9LQ4="],["assets/note-calcul-B1z6FDdb.js","sha256-pc/r0km943+Wa+5DJt1RZxQ5MS4ir32n9daDpCHmcBM="],["assets/openjpeg-HvMz5KIw.wasm","sha256-fqSysEYTNwrU6cEWLadQzIi0sXbqwNDBZLPK/yP8CkY="],["assets/page-CmiTVsU-.js","sha256-YQU7GFsJyAY7/NK63REKa6TcuQt8W63MxoEOUg4ffzQ="],["assets/pastille-6WOvjxt-.png","sha256-LsY/N1uqLeKW8G8CuL9WRbXx7e5TxeAYRqbX9gWGyYI="],["assets/pdf-CV7scwVy.js","sha256-FSrwfclRIXzJ5ln+Am6h5MFooipz167VXMedvyOn7Rs="],["assets/pdf-Dkmw_G0e.js","sha256-OZ8qa3TCb7q0Ms6S4iB98JS+wJtIxaU955KFsgfO4bs="],["assets/pdf.worker-BFoTX85J.js","sha256-fBZS7Iw7/lNlcpzMdjBAd3tbluhnPSBTtzNWavGlqF4="],["assets/pierre-FHjy1nkz.webp","sha256-R24cd2a9Cv6MQJCsdTR2D4V3Vjg6iTg57eWNaQ8ZZG8="],["assets/placage-C5FPLis1.webp","sha256-Hhl0oULUnvnknwMbWm5b08NDjqaM0LpJ9GioW0ZS3z8="],["assets/preparer-BHHax1eY.js","sha256-/n6EtUIY/osLlSBbAjuLTFYjcsfGYmLJNHPZ+l58ktM="],["assets/proces-verbal-83YtIxPv.js","sha256-/G55ptX8x9O6DIMOSPOfh9kUFsN5AQtCDn0ZbJ0MXeM="],["assets/realisations-3EIff4nf.js","sha256-De5Q94Jgj0FTWAPeIWVmodR9aar+87TXl5I2Ue6RoG0="],["assets/rolldown-runtime-DUjHZjTj.js","sha256-uIMv3fvA1UicoL9uJ9xvelmVaehqC5I3vX3aVuNpwMg="],["assets/scene-CZjf9RnZ.js","sha256-+ld1nlyTPwknkzvAFOqqIbiFSQ6CKhgWcrU79I2f0mU="],["assets/sofia-sans-semi-condensed-cyrillic-wght-normal-DVX2CV0j.woff2","sha256-WRpF85+LU+C8hCedXFoT8ewBMF8oSSKhunpkOZBgEMM="],["assets/sofia-sans-semi-condensed-greek-wght-normal-5cuivqT9.woff2","sha256-RHEziGePpldQ0+d/szzFHo3ZzyL7lWMVvEEpfp/8NhI="],["assets/sofia-sans-semi-condensed-latin-ext-wght-normal-D3eo18ck.woff2","sha256-Fik28dGkC/XGOzHdU9fZpqRANYnduhO3Bu37xGmVBQk="],["assets/sofia-sans-semi-condensed-latin-wght-normal-BH1OZgkZ.woff2","sha256-8A2QjCotDs+h8CsbsfaxTGi21jRoh2uwQytzFlI3HUo="],["assets/src-DWDuPnTx.js","sha256-JRkHPeSxo2rgbJK8gsPdytApY94rut/nnPQiMf92MOs="],["assets/terre-C8taOHLE.webp","sha256-so995i6sbEeScevgXfTcsr8v10F5ik5DV9GmP289Be4="],["assets/tesseract-core-simd-lstm.wasm-D4IWHdQk.js","sha256-xYtGpMeWwLivzPd1kdW4dbaJa0XUArvOjKpvU2JEezg="],["assets/tissu-Cl1-MqsI.webp","sha256-n+SjguXv2pJ7IkGKYYE+VtZB4At5nZq5j/ORozRpVlg="],["assets/tissu-relief-DcwBuL_m.webp","sha256-z22Lrazlgj7GfgwZOuxrcBhaX+PAWHBU2NrRBTXvNNQ="],["assets/video-BXKq0K-u.js","sha256-0ElqM6NLFobo9Rm7yeI//tpMvP5RIxfQI35jWfw0HUc="],["assets/worker.min-32WLk7pY.js","sha256-V2t99+M5PhN+UYSTV8mttT/nrBu2m/oGzz1hUg8YLG0="],["icones/apple-touch-icon.png","sha256-9j3seFMMsWavTRkrUMxCfC/E4J8gMEVxSzD9cuXdQTM="],["icones/icone-192.png","sha256-FTnBOogYJKVGF2SreN+4kvCxCCKDQrPvCarfVWxCYW4="],["icones/icone-512.png","sha256-hO1uwdoCL08OurPtDCdBgqDOudCu9agUx1t8wBnZaLM="],["icones/icone-masque-512.png","sha256-vqlDcXHn8BskpUKOR5H6R4/ffW+1dDAhZhC0ED1eIKY="],["./","sha256-VZSihETA8qmwgEgrW0dN2wSqUZtuO0oRh80bCgDOS8c="],["manifest.webmanifest","sha256-yY7ZcAWbZEwHzxxkURK/S09SkCvv3C/5oGXeUOcJHh0="]];
const PREFIXE = 'kab-design-';
const CACHE = PREFIXE + 'a6ebf0060852';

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
