// Garde l'application sur l'appareil pour qu'elle s'ouvre sans connexion. Écrit dans le dossier fabriqué par `installable.ts`.
// Ne touche jamais aux plans : ils sont dans IndexedDB, pas dans ce cache.
const FICHIERS = [["assets/CYZ2qwst/eng.traineddata","sha256-RbTLNGckrBd08cNvQvGCuIe82yjr5j5v/5CsQfP8/5E="],["assets/bois-D4DR9O3_.webp","sha256-I3bi3r2rXmGcembpOXukec+ABp0g3gfNJGiZpytCoKc="],["assets/browser-CY7b9oqb.js","sha256-g6TvcUsUaGNWL/Ken9EDtregwJ2/7d3I5LSjpe0TNM8="],["assets/chape-D4yU2--7.webp","sha256-809dadDMpAMEDWjLH711+XOCEWh8tq0nAoXkq6gCSik="],["assets/chape-relief-Chj0-UzW.webp","sha256-TRl9SUnmlwkFZW4ZGvGe9BwCwGzbb/ukvPj6SMvI+I0="],["assets/classeur-BvSqwRRd.js","sha256-2pa+pr2VyDHjvgo94EO9JY3G28IjguQVMIoXEsW7Z9c="],["assets/compte-rendu-C7zJ2dKR.js","sha256-aBEpFy0VLJ8Moc4xmczhP0i770fWLgugmc1ZNVJqCEA="],["assets/deplacements-Ci8swy8C.js","sha256-nLe7qkd9KcwERBUN0auz5UYwNZ8RV+XgECKJjrhJLzo="],["assets/devis-C4a0aFav.js","sha256-D5OJ48vEwuNiU6erbZmiN66UOc4gfbeeHvtfBnyxivQ="],["assets/dpgf-BOLcl4oA.js","sha256-wylVzK+pES/yc6lgyx42sv241fd4wixnw8Kc6f/UZEA="],["assets/ecorce-BFdP3led.webp","sha256-K3tv5OMTNX2pAZE4NckvCi85bqmxIJIbEn22TZXUmro="],["assets/ecrit-B9QcWjMR.js","sha256-G6w9rJ6YeEfLAMvYJ3SZtJsbrpr4WlLV12rEl2edtQY="],["assets/enduit-DTTHqv2l.webp","sha256-EBEllI72EJTx/lUCwBeYhiZYnT8D8xC/qBsIolzwez4="],["assets/enduit-relief-BeN4VNyh.webp","sha256-xD+0sQdOqMmj8YH3kO8zJngoOAcUqALJyiCNMPQOQRQ="],["assets/excel-CA4xrg4q.js","sha256-aVH8r/YBX0WTRPIQRCcD+HbO9+0MQx+JR/oPizDtNS0="],["assets/feuilles-DIDOkHNt.webp","sha256-2FRmYiCEAFklGB62s7jszTjp3p20e57e+2UN9tOIdWk="],["assets/film-BYSPegt1.js","sha256-xCT9aQ8Yx9cCLvfRyvFxsYwrkpizu4XVwP7ERXtasWQ="],["assets/herbe-CcSDqbn0.webp","sha256-Kwr0IhlipVbRyyR83wzTmnmvM8rfKJpFFP1Q0lIuDJQ="],["assets/index-C0yvAgOe.css","sha256-7bRkLCVgtyGnykWILWKyrBm49FlohlAc5RiAuxfA15o="],["assets/index-DGffiaOX.js","sha256-LwkQg8WUTN+7Mmz8xfrN5kvCyahAVFoo2WGWNpiEOzo="],["assets/jbig2-BUnLb-NU.wasm","sha256-Rm9FwqYaaYFS+1QAwn5W/yzrc9y3H94/w2alAjCOqrA="],["assets/joints-DirZDw3o.js","sha256-lJulm5EmiwduFWEq/ASsUY8+Dy4pIecKNmACLu0/gxw="],["assets/lire-cotes-DoovXF2s.js","sha256-mnFu2TiPeeStcWZUwgneX4ojeg4N4ljA81FXxmaXYls="],["assets/logo-Dznaq0er.png","sha256-UVcUNQ+FX7h6lXzXTkV3UkBt3nu7bAeHzMDQ/rE6lis="],["assets/module-vide-DOwCrGXH.js","sha256-Fmvvlu+r409SWXmhpHr1jLvAnCxBLTNYOcK7hVE9LQ4="],["assets/note-calcul-Ccht3lj0.js","sha256-wyLIstg9wz7ir/h6ZV+nwrDrb7x7oTsJfhS4bnUa3SA="],["assets/openjpeg-HvMz5KIw.wasm","sha256-fqSysEYTNwrU6cEWLadQzIi0sXbqwNDBZLPK/yP8CkY="],["assets/page-CmiTVsU-.js","sha256-YQU7GFsJyAY7/NK63REKa6TcuQt8W63MxoEOUg4ffzQ="],["assets/pdf-Dkmw_G0e.js","sha256-OZ8qa3TCb7q0Ms6S4iB98JS+wJtIxaU955KFsgfO4bs="],["assets/pdf-SXwD_7pa.js","sha256-lTh5/h0fD7CqiZ+CH5ehDxV3FSNE4A5iyW86Qt4+VcI="],["assets/pdf.worker-BreveqQY.js","sha256-QKMhn3t3ofajJn4OY+NmANu1RmKWEVp20aTbld3bwqE="],["assets/pierre-FHjy1nkz.webp","sha256-R24cd2a9Cv6MQJCsdTR2D4V3Vjg6iTg57eWNaQ8ZZG8="],["assets/placage-C5FPLis1.webp","sha256-Hhl0oULUnvnknwMbWm5b08NDjqaM0LpJ9GioW0ZS3z8="],["assets/preparer-Cryr4Olk.js","sha256-s7vcOn2XNajLI+5E0bKpO3erIgoKdMYrbNTOyvKthaw="],["assets/proces-verbal-BNQGZnKA.js","sha256-BlmPaEXL+JP0oriH4ch204w4yh9/OEf90yanH7yVwZY="],["assets/realisations-CoNEHnCe.js","sha256-YucgCqdXhxdYcF725hFFNOpkOI8D4dcrsCy98WpUw5U="],["assets/rolldown-runtime-DUjHZjTj.js","sha256-uIMv3fvA1UicoL9uJ9xvelmVaehqC5I3vX3aVuNpwMg="],["assets/scene-BeoDBQIQ.js","sha256-q6fPfiYo1nIYiUkojZKwskF2CEhciE/XVv4diUfYOKU="],["assets/sofia-sans-semi-condensed-cyrillic-wght-normal-DVX2CV0j.woff2","sha256-WRpF85+LU+C8hCedXFoT8ewBMF8oSSKhunpkOZBgEMM="],["assets/sofia-sans-semi-condensed-greek-wght-normal-5cuivqT9.woff2","sha256-RHEziGePpldQ0+d/szzFHo3ZzyL7lWMVvEEpfp/8NhI="],["assets/sofia-sans-semi-condensed-latin-ext-wght-normal-D3eo18ck.woff2","sha256-Fik28dGkC/XGOzHdU9fZpqRANYnduhO3Bu37xGmVBQk="],["assets/sofia-sans-semi-condensed-latin-wght-normal-BH1OZgkZ.woff2","sha256-8A2QjCotDs+h8CsbsfaxTGi21jRoh2uwQytzFlI3HUo="],["assets/src-DWDuPnTx.js","sha256-JRkHPeSxo2rgbJK8gsPdytApY94rut/nnPQiMf92MOs="],["assets/terre-C8taOHLE.webp","sha256-so995i6sbEeScevgXfTcsr8v10F5ik5DV9GmP289Be4="],["assets/tesseract-core-simd-lstm.wasm-D4IWHdQk.js","sha256-xYtGpMeWwLivzPd1kdW4dbaJa0XUArvOjKpvU2JEezg="],["assets/tissu-Cl1-MqsI.webp","sha256-n+SjguXv2pJ7IkGKYYE+VtZB4At5nZq5j/ORozRpVlg="],["assets/tissu-relief-DcwBuL_m.webp","sha256-z22Lrazlgj7GfgwZOuxrcBhaX+PAWHBU2NrRBTXvNNQ="],["assets/video-BXKq0K-u.js","sha256-0ElqM6NLFobo9Rm7yeI//tpMvP5RIxfQI35jWfw0HUc="],["assets/worker.min-32WLk7pY.js","sha256-V2t99+M5PhN+UYSTV8mttT/nrBu2m/oGzz1hUg8YLG0="],["icones/apple-touch-icon.png","sha256-vO8tlxbF9qMG22WmUXz0v87I5XlTmC9YfNuU3yUpoDc="],["icones/icone-192.png","sha256-1goS4iHWjtdaLkp/HCTzxAvJ2t6f3U3EbMPIQb5MvXI="],["icones/icone-512.png","sha256-UslrQat9zzOpnYh3v24x/XestIu2yyP6e8qEy8XBHN8="],["icones/icone-masque-512.png","sha256-MAD91QwuFPQz2mv7arMVKfeDW45QlQXVDqgcCKwa1b4="],["icones/icone.svg","sha256-OOCa69ZeR0EtWVbYkqSJbvxHgm9Bxekdd2r/TzvJxhw="],["./","sha256-qcfnE6HqEUZGbcOIMWrkcAujZK8UQ0WlhQHHRdYGrI0="],["manifest.webmanifest","sha256-yY7ZcAWbZEwHzxxkURK/S09SkCvv3C/5oGXeUOcJHh0="]];
const PREFIXE = 'kab-design-';
const CACHE = PREFIXE + '0f1e8b77f117';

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
