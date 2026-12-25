// Garde l'application sur l'appareil pour qu'elle s'ouvre sans connexion. Écrit dans le dossier fabriqué par `installable.ts`.
// Ne touche jamais aux plans : ils sont dans IndexedDB, pas dans ce cache.
const FICHIERS = [["assets/CYZ2qwst/eng.traineddata","sha256-RbTLNGckrBd08cNvQvGCuIe82yjr5j5v/5CsQfP8/5E="],["assets/bois-D4DR9O3_.webp","sha256-I3bi3r2rXmGcembpOXukec+ABp0g3gfNJGiZpytCoKc="],["assets/browser-CY7b9oqb.js","sha256-g6TvcUsUaGNWL/Ken9EDtregwJ2/7d3I5LSjpe0TNM8="],["assets/chape-D4yU2--7.webp","sha256-809dadDMpAMEDWjLH711+XOCEWh8tq0nAoXkq6gCSik="],["assets/chape-relief-Chj0-UzW.webp","sha256-TRl9SUnmlwkFZW4ZGvGe9BwCwGzbb/ukvPj6SMvI+I0="],["assets/classeur-BvSqwRRd.js","sha256-2pa+pr2VyDHjvgo94EO9JY3G28IjguQVMIoXEsW7Z9c="],["assets/compte-rendu-D9hUkOxu.js","sha256-h2/MzSbAe7M5x9vIkmRLSR5FA4Y/fxbOZkEgN1PLynQ="],["assets/deplacements-NSjeiXPh.js","sha256-QoobOFKQWC4sg6n+kyCK2CMGvou6vZOmR/f2Dlph4J8="],["assets/devis-Cjh9pOvF.js","sha256-jzxciMC/3/YrXI3BQiwHnwjRx62PUDVN85sPpuP+t08="],["assets/dpgf-BcY5xPfG.js","sha256-uvczfEm1T2PDxTrN8ZlXrQKCA2tOKn/Jg4BwcHP320I="],["assets/ecorce-BFdP3led.webp","sha256-K3tv5OMTNX2pAZE4NckvCi85bqmxIJIbEn22TZXUmro="],["assets/ecrit-CHZ3YiNz.js","sha256-3smhHMt4ifHuO/3d4+PLPk1Vz7Qr6BCuQUAOStWSZ5I="],["assets/enduit-DTTHqv2l.webp","sha256-EBEllI72EJTx/lUCwBeYhiZYnT8D8xC/qBsIolzwez4="],["assets/enduit-relief-BeN4VNyh.webp","sha256-xD+0sQdOqMmj8YH3kO8zJngoOAcUqALJyiCNMPQOQRQ="],["assets/excel-DDryC9_e.js","sha256-mGDtzA3zavP9ZhwRqHJhM46ODSt9emIlIYcURcmKj2I="],["assets/feuilles-DIDOkHNt.webp","sha256-2FRmYiCEAFklGB62s7jszTjp3p20e57e+2UN9tOIdWk="],["assets/herbe-CcSDqbn0.webp","sha256-Kwr0IhlipVbRyyR83wzTmnmvM8rfKJpFFP1Q0lIuDJQ="],["assets/index-BQVZ8KD-.css","sha256-WNCwOGHO0qL+BaxZbpnxPtveLJFOGhos7erWIQ/WAq4="],["assets/index-DcuptF8t.js","sha256-UAi55pivfPinkK7+aB9hYQyn7YdiU30vKFhhH9oziqQ="],["assets/jbig2-BUnLb-NU.wasm","sha256-Rm9FwqYaaYFS+1QAwn5W/yzrc9y3H94/w2alAjCOqrA="],["assets/lire-cotes-B-dFc710.js","sha256-NoTf0RfJ7PVq7ASK1Y2bPFGuy8OoKmiZB5kHYko7Wm4="],["assets/logo-Dznaq0er.png","sha256-UVcUNQ+FX7h6lXzXTkV3UkBt3nu7bAeHzMDQ/rE6lis="],["assets/module-vide-DOwCrGXH.js","sha256-Fmvvlu+r409SWXmhpHr1jLvAnCxBLTNYOcK7hVE9LQ4="],["assets/openjpeg-HvMz5KIw.wasm","sha256-fqSysEYTNwrU6cEWLadQzIi0sXbqwNDBZLPK/yP8CkY="],["assets/page-CmiTVsU-.js","sha256-YQU7GFsJyAY7/NK63REKa6TcuQt8W63MxoEOUg4ffzQ="],["assets/pdf-Bf79w7N4.js","sha256-QsulwXx0Px1/RTK7WIGQvp/704yVxvqOEjfDBqfHIus="],["assets/pdf-Dkmw_G0e.js","sha256-OZ8qa3TCb7q0Ms6S4iB98JS+wJtIxaU955KFsgfO4bs="],["assets/pdf.worker-CKhNehSu.js","sha256-iS5TgHqQ/asxwKwcmdWWhL/Ywv4kOL14PUs+qg5ek/Y="],["assets/pierre-FHjy1nkz.webp","sha256-R24cd2a9Cv6MQJCsdTR2D4V3Vjg6iTg57eWNaQ8ZZG8="],["assets/placage-C5FPLis1.webp","sha256-Hhl0oULUnvnknwMbWm5b08NDjqaM0LpJ9GioW0ZS3z8="],["assets/proces-verbal-BEfC9XSf.js","sha256-fOkf1NzioiuwuuhI6CshcwfGZdEDifElKz+VYJ0avGQ="],["assets/realisations-K0NKjUqE.js","sha256-2lABEi3AQCqtSD9d/nbfE2dLK2NVzFFLBmjH2En3e28="],["assets/scene-COfHB4di.js","sha256-V41X9tTPlhrEUgRAvqh6mtvGZj0wJ2s4t0h9cHNRHdk="],["assets/sofia-sans-semi-condensed-cyrillic-wght-normal-DVX2CV0j.woff2","sha256-WRpF85+LU+C8hCedXFoT8ewBMF8oSSKhunpkOZBgEMM="],["assets/sofia-sans-semi-condensed-greek-wght-normal-5cuivqT9.woff2","sha256-RHEziGePpldQ0+d/szzFHo3ZzyL7lWMVvEEpfp/8NhI="],["assets/sofia-sans-semi-condensed-latin-ext-wght-normal-D3eo18ck.woff2","sha256-Fik28dGkC/XGOzHdU9fZpqRANYnduhO3Bu37xGmVBQk="],["assets/sofia-sans-semi-condensed-latin-wght-normal-BH1OZgkZ.woff2","sha256-8A2QjCotDs+h8CsbsfaxTGi21jRoh2uwQytzFlI3HUo="],["assets/src-BaPxVuiF.js","sha256-3nKHLTIy0tl4wjhaXszXzhJWdKvYoVUrpG7H4zHY2kg="],["assets/tesseract-core-simd-lstm.wasm-D4IWHdQk.js","sha256-xYtGpMeWwLivzPd1kdW4dbaJa0XUArvOjKpvU2JEezg="],["assets/tissu-Cl1-MqsI.webp","sha256-n+SjguXv2pJ7IkGKYYE+VtZB4At5nZq5j/ORozRpVlg="],["assets/tissu-relief-DcwBuL_m.webp","sha256-z22Lrazlgj7GfgwZOuxrcBhaX+PAWHBU2NrRBTXvNNQ="],["assets/worker.min-32WLk7pY.js","sha256-V2t99+M5PhN+UYSTV8mttT/nrBu2m/oGzz1hUg8YLG0="],["icones/apple-touch-icon.png","sha256-vO8tlxbF9qMG22WmUXz0v87I5XlTmC9YfNuU3yUpoDc="],["icones/icone-192.png","sha256-1goS4iHWjtdaLkp/HCTzxAvJ2t6f3U3EbMPIQb5MvXI="],["icones/icone-512.png","sha256-UslrQat9zzOpnYh3v24x/XestIu2yyP6e8qEy8XBHN8="],["icones/icone-masque-512.png","sha256-MAD91QwuFPQz2mv7arMVKfeDW45QlQXVDqgcCKwa1b4="],["icones/icone.svg","sha256-OOCa69ZeR0EtWVbYkqSJbvxHgm9Bxekdd2r/TzvJxhw="],["./","sha256-GlnttValj5Ug3DUQhTZAvkMXvCwzMQy8xjZSoSzEyVA="],["manifest.webmanifest","sha256-yY7ZcAWbZEwHzxxkURK/S09SkCvv3C/5oGXeUOcJHh0="]];
const PREFIXE = 'kab-design-';
const CACHE = PREFIXE + 'a905b94242c6';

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
