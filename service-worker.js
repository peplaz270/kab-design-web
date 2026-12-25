// Garde l'application sur l'appareil pour qu'elle s'ouvre sans connexion. Écrit dans le dossier fabriqué par `installable.ts`.
// Ne touche jamais aux plans : ils sont dans IndexedDB, pas dans ce cache.
const FICHIERS = [["assets/CYZ2qwst/eng.traineddata","sha256-RbTLNGckrBd08cNvQvGCuIe82yjr5j5v/5CsQfP8/5E="],["assets/bois-D4DR9O3_.webp","sha256-I3bi3r2rXmGcembpOXukec+ABp0g3gfNJGiZpytCoKc="],["assets/bois-relief-BWF7HTqv.webp","sha256-o9rOKDdW8KB+en490IAhncw3xmvOD/3Uv3BYg1cvtac="],["assets/browser-CY7b9oqb.js","sha256-g6TvcUsUaGNWL/Ken9EDtregwJ2/7d3I5LSjpe0TNM8="],["assets/chape-D4yU2--7.webp","sha256-809dadDMpAMEDWjLH711+XOCEWh8tq0nAoXkq6gCSik="],["assets/chape-relief-Chj0-UzW.webp","sha256-TRl9SUnmlwkFZW4ZGvGe9BwCwGzbb/ukvPj6SMvI+I0="],["assets/dpgf-X5k9ZFPr.js","sha256-KqWiDU9DIQx4+dMjZJtLja0zcU3oo6c1fx96sg/APpE="],["assets/ecorce-BFdP3led.webp","sha256-K3tv5OMTNX2pAZE4NckvCi85bqmxIJIbEn22TZXUmro="],["assets/enduit-DTTHqv2l.webp","sha256-EBEllI72EJTx/lUCwBeYhiZYnT8D8xC/qBsIolzwez4="],["assets/enduit-relief-BeN4VNyh.webp","sha256-xD+0sQdOqMmj8YH3kO8zJngoOAcUqALJyiCNMPQOQRQ="],["assets/excel-CN7cYvV9.js","sha256-Pzf5oGGZBD7PJKP2Q9gPp3Pa7pZ2W3VC57Es3Pu7q08="],["assets/feuilles-DIDOkHNt.webp","sha256-2FRmYiCEAFklGB62s7jszTjp3p20e57e+2UN9tOIdWk="],["assets/herbe-CcSDqbn0.webp","sha256-Kwr0IhlipVbRyyR83wzTmnmvM8rfKJpFFP1Q0lIuDJQ="],["assets/index-DmK7uNF_.js","sha256-nvfZxLfkIbiesvJL19/ONXpRFdYppdcEOybu5rZzOkM="],["assets/index-H0kd3BS9.css","sha256-m6EUyyQog5Jw8FZCG8SdgCz3No5uw//kN8aq7IYFjfw="],["assets/jbig2-BUnLb-NU.wasm","sha256-Rm9FwqYaaYFS+1QAwn5W/yzrc9y3H94/w2alAjCOqrA="],["assets/lire-cotes-KDOX8msm.js","sha256-PS+DUAbFn8jk2LIygvhyLaDZtOx+rucIrtCdRicUbDY="],["assets/logo-Dznaq0er.png","sha256-UVcUNQ+FX7h6lXzXTkV3UkBt3nu7bAeHzMDQ/rE6lis="],["assets/module-vide-DOwCrGXH.js","sha256-Fmvvlu+r409SWXmhpHr1jLvAnCxBLTNYOcK7hVE9LQ4="],["assets/openjpeg-HvMz5KIw.wasm","sha256-fqSysEYTNwrU6cEWLadQzIi0sXbqwNDBZLPK/yP8CkY="],["assets/pdf-COrOgRUg.js","sha256-gUL+L5YE3KtjmB2Zt2uhN59NkzcP0mjcVnm2jFYQpLo="],["assets/pdf-Dkmw_G0e.js","sha256-OZ8qa3TCb7q0Ms6S4iB98JS+wJtIxaU955KFsgfO4bs="],["assets/pdf.worker-EuF_nqYX.js","sha256-3cZDgbsbWleCnL8qbHviQdYG5ThXQZUloEkvOI7xutA="],["assets/pierre-FHjy1nkz.webp","sha256-R24cd2a9Cv6MQJCsdTR2D4V3Vjg6iTg57eWNaQ8ZZG8="],["assets/realisations-bU0WCZAO.js","sha256-PUa/jBQuH3dDoY07w31sxQstPCYURCATmfVzJ/hjnZk="],["assets/scene-BoPhuJO_.js","sha256-dSH49FEpoJl0CghZety3mSWTDNe2Ob2REb5013CZvoc="],["assets/sofia-sans-semi-condensed-cyrillic-wght-normal-DVX2CV0j.woff2","sha256-WRpF85+LU+C8hCedXFoT8ewBMF8oSSKhunpkOZBgEMM="],["assets/sofia-sans-semi-condensed-greek-wght-normal-5cuivqT9.woff2","sha256-RHEziGePpldQ0+d/szzFHo3ZzyL7lWMVvEEpfp/8NhI="],["assets/sofia-sans-semi-condensed-latin-ext-wght-normal-D3eo18ck.woff2","sha256-Fik28dGkC/XGOzHdU9fZpqRANYnduhO3Bu37xGmVBQk="],["assets/sofia-sans-semi-condensed-latin-wght-normal-BH1OZgkZ.woff2","sha256-8A2QjCotDs+h8CsbsfaxTGi21jRoh2uwQytzFlI3HUo="],["assets/src-WvuTJ_kw.js","sha256-280S8Kmnm/CEAn8i7x0ovcgmJEQiZgdj0OerH2AS8oI="],["assets/tesseract-core-simd-lstm.wasm-D4IWHdQk.js","sha256-xYtGpMeWwLivzPd1kdW4dbaJa0XUArvOjKpvU2JEezg="],["assets/tissu-Cl1-MqsI.webp","sha256-n+SjguXv2pJ7IkGKYYE+VtZB4At5nZq5j/ORozRpVlg="],["assets/tissu-relief-DcwBuL_m.webp","sha256-z22Lrazlgj7GfgwZOuxrcBhaX+PAWHBU2NrRBTXvNNQ="],["assets/worker.min-32WLk7pY.js","sha256-V2t99+M5PhN+UYSTV8mttT/nrBu2m/oGzz1hUg8YLG0="],["icones/apple-touch-icon.png","sha256-vO8tlxbF9qMG22WmUXz0v87I5XlTmC9YfNuU3yUpoDc="],["icones/icone-192.png","sha256-1goS4iHWjtdaLkp/HCTzxAvJ2t6f3U3EbMPIQb5MvXI="],["icones/icone-512.png","sha256-UslrQat9zzOpnYh3v24x/XestIu2yyP6e8qEy8XBHN8="],["icones/icone-masque-512.png","sha256-MAD91QwuFPQz2mv7arMVKfeDW45QlQXVDqgcCKwa1b4="],["icones/icone.svg","sha256-OOCa69ZeR0EtWVbYkqSJbvxHgm9Bxekdd2r/TzvJxhw="],["./","sha256-NSMqGXlc7umBl+HO48+Rpsnx6Xy+wPPlRf7xVg6Vqts="],["manifest.webmanifest","sha256-yY7ZcAWbZEwHzxxkURK/S09SkCvv3C/5oGXeUOcJHh0="]];
const PREFIXE = 'kab-design-';
const CACHE = PREFIXE + '3c1a85bd9384';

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
