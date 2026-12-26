// Garde l'application sur l'appareil pour qu'elle s'ouvre sans connexion. Écrit dans le dossier fabriqué par `installable.ts`.
// Ne touche jamais aux plans : ils sont dans IndexedDB, pas dans ce cache.
const FICHIERS = [["assets/CYZ2qwst/eng.traineddata","sha256-RbTLNGckrBd08cNvQvGCuIe82yjr5j5v/5CsQfP8/5E="],["assets/bois-D4DR9O3_.webp","sha256-I3bi3r2rXmGcembpOXukec+ABp0g3gfNJGiZpytCoKc="],["assets/browser-CY7b9oqb.js","sha256-g6TvcUsUaGNWL/Ken9EDtregwJ2/7d3I5LSjpe0TNM8="],["assets/chape-D4yU2--7.webp","sha256-809dadDMpAMEDWjLH711+XOCEWh8tq0nAoXkq6gCSik="],["assets/chape-relief-Chj0-UzW.webp","sha256-TRl9SUnmlwkFZW4ZGvGe9BwCwGzbb/ukvPj6SMvI+I0="],["assets/classeur-BvSqwRRd.js","sha256-2pa+pr2VyDHjvgo94EO9JY3G28IjguQVMIoXEsW7Z9c="],["assets/compte-rendu-CMlvUx3Z.js","sha256-1Jrecab4MUGVBPReFY9F4WyCHUVulMTvY8S/UnSO638="],["assets/deplacements-BFG6CrDY.js","sha256-M4ag/Gm+p25qSdbYXKsBmFVtLhYuIZRgi33hNZ7SvmE="],["assets/devis-DyI_5CHH.js","sha256-TQsg+ZKzPN+TKBkhPd7M3iBGQ4rSnNJdM5OmmQPz/c0="],["assets/dpgf-DSNvLjqO.js","sha256-fHR96zqSHNKfK69RZ5+rke/VG79RNUaieXSvFhjw0xU="],["assets/ecorce-BFdP3led.webp","sha256-K3tv5OMTNX2pAZE4NckvCi85bqmxIJIbEn22TZXUmro="],["assets/ecrit-B_AqB0Nv.js","sha256-DwArJWxCWHEAJdhS9n0VElzYu5Qf+ol3D6RsmTB9CTI="],["assets/enduit-DTTHqv2l.webp","sha256-EBEllI72EJTx/lUCwBeYhiZYnT8D8xC/qBsIolzwez4="],["assets/enduit-relief-BeN4VNyh.webp","sha256-xD+0sQdOqMmj8YH3kO8zJngoOAcUqALJyiCNMPQOQRQ="],["assets/excel-BlsWt-8s.js","sha256-2/CZa+EvKpFKJYoGDzNnxX1aH89C5AFjI2HI6uIAhQk="],["assets/feuilles-DIDOkHNt.webp","sha256-2FRmYiCEAFklGB62s7jszTjp3p20e57e+2UN9tOIdWk="],["assets/film-BMQ3iB7R.js","sha256-7WnNHxr32UI0j3T/bs4DEV4kuDpckxgjpz21z2UYDEc="],["assets/herbe-CcSDqbn0.webp","sha256-Kwr0IhlipVbRyyR83wzTmnmvM8rfKJpFFP1Q0lIuDJQ="],["assets/index-B9C5fE7k.js","sha256-t1+K+qevZ+yIJZiYPjT6kUSoT0C/V8Db1tv4TC77rbM="],["assets/index-fNR1Dv_j.css","sha256-XB0JShTFY3yaYx5HAyz2ToYUTTOuKHB50L3BfUJkInQ="],["assets/jbig2-BUnLb-NU.wasm","sha256-Rm9FwqYaaYFS+1QAwn5W/yzrc9y3H94/w2alAjCOqrA="],["assets/joints-xbeIo98A.js","sha256-W9UNsNM0VWRcdokU/qTDl+maTrE3UpYaoEytSr/E7yc="],["assets/lire-cotes-HNZ7FfYj.js","sha256-QrxKr7oWZOSSpaXyf1A7Kp5YKLOBY6irjp03W4p0KRc="],["assets/logo-Dznaq0er.png","sha256-UVcUNQ+FX7h6lXzXTkV3UkBt3nu7bAeHzMDQ/rE6lis="],["assets/module-vide-DOwCrGXH.js","sha256-Fmvvlu+r409SWXmhpHr1jLvAnCxBLTNYOcK7hVE9LQ4="],["assets/note-calcul-B4_vHXBp.js","sha256-x8p1z74pyRLDIMVWE83Q1/dSbpzcUsCn37jaMN+UHP8="],["assets/openjpeg-HvMz5KIw.wasm","sha256-fqSysEYTNwrU6cEWLadQzIi0sXbqwNDBZLPK/yP8CkY="],["assets/page-CmiTVsU-.js","sha256-YQU7GFsJyAY7/NK63REKa6TcuQt8W63MxoEOUg4ffzQ="],["assets/pdf-BP1mllJ6.js","sha256-KRX5SIcdYFTxdeRUZaRm9NCYW0LxLF8pA+pdRKJc+dI="],["assets/pdf-Dkmw_G0e.js","sha256-OZ8qa3TCb7q0Ms6S4iB98JS+wJtIxaU955KFsgfO4bs="],["assets/pdf.worker-ByuXNhhR.js","sha256-7TQcfU2w8wpwHaGQvXT1wuvts06C/RA0WvKRfmje2ow="],["assets/pierre-FHjy1nkz.webp","sha256-R24cd2a9Cv6MQJCsdTR2D4V3Vjg6iTg57eWNaQ8ZZG8="],["assets/placage-C5FPLis1.webp","sha256-Hhl0oULUnvnknwMbWm5b08NDjqaM0LpJ9GioW0ZS3z8="],["assets/preparer-Cw7Di93A.js","sha256-qQ7hYk4r4t9ZBDb+2GQ682IWLLYtqsL1I3Ensz+cKOo="],["assets/proces-verbal-Dd-LUqSD.js","sha256-prQMhfRCI3Ggt69xA3xf7lD52v7JHChzsuv1vwu4Srk="],["assets/realisations-CJHaD4bk.js","sha256-+InnS4ToOnXbhkQwhdWErbEV8gK6XRiHfMDDsR8Obgg="],["assets/rolldown-runtime-DUjHZjTj.js","sha256-uIMv3fvA1UicoL9uJ9xvelmVaehqC5I3vX3aVuNpwMg="],["assets/scene-BaSBzxBa.js","sha256-6NDwQvXl54g3M3LrufYD/RqWvfotsQxpUCxWBgEQaL8="],["assets/sofia-sans-semi-condensed-cyrillic-wght-normal-DVX2CV0j.woff2","sha256-WRpF85+LU+C8hCedXFoT8ewBMF8oSSKhunpkOZBgEMM="],["assets/sofia-sans-semi-condensed-greek-wght-normal-5cuivqT9.woff2","sha256-RHEziGePpldQ0+d/szzFHo3ZzyL7lWMVvEEpfp/8NhI="],["assets/sofia-sans-semi-condensed-latin-ext-wght-normal-D3eo18ck.woff2","sha256-Fik28dGkC/XGOzHdU9fZpqRANYnduhO3Bu37xGmVBQk="],["assets/sofia-sans-semi-condensed-latin-wght-normal-BH1OZgkZ.woff2","sha256-8A2QjCotDs+h8CsbsfaxTGi21jRoh2uwQytzFlI3HUo="],["assets/src-DWDuPnTx.js","sha256-JRkHPeSxo2rgbJK8gsPdytApY94rut/nnPQiMf92MOs="],["assets/terre-C8taOHLE.webp","sha256-so995i6sbEeScevgXfTcsr8v10F5ik5DV9GmP289Be4="],["assets/tesseract-core-simd-lstm.wasm-D4IWHdQk.js","sha256-xYtGpMeWwLivzPd1kdW4dbaJa0XUArvOjKpvU2JEezg="],["assets/tissu-Cl1-MqsI.webp","sha256-n+SjguXv2pJ7IkGKYYE+VtZB4At5nZq5j/ORozRpVlg="],["assets/tissu-relief-DcwBuL_m.webp","sha256-z22Lrazlgj7GfgwZOuxrcBhaX+PAWHBU2NrRBTXvNNQ="],["assets/video-BXKq0K-u.js","sha256-0ElqM6NLFobo9Rm7yeI//tpMvP5RIxfQI35jWfw0HUc="],["assets/worker.min-32WLk7pY.js","sha256-V2t99+M5PhN+UYSTV8mttT/nrBu2m/oGzz1hUg8YLG0="],["icones/apple-touch-icon.png","sha256-vO8tlxbF9qMG22WmUXz0v87I5XlTmC9YfNuU3yUpoDc="],["icones/icone-192.png","sha256-1goS4iHWjtdaLkp/HCTzxAvJ2t6f3U3EbMPIQb5MvXI="],["icones/icone-512.png","sha256-UslrQat9zzOpnYh3v24x/XestIu2yyP6e8qEy8XBHN8="],["icones/icone-masque-512.png","sha256-MAD91QwuFPQz2mv7arMVKfeDW45QlQXVDqgcCKwa1b4="],["icones/icone.svg","sha256-OOCa69ZeR0EtWVbYkqSJbvxHgm9Bxekdd2r/TzvJxhw="],["./","sha256-RJNc3KSnU9y8COq6kyDnCCqfaN7HnQZxEslc9AiW7Ic="],["manifest.webmanifest","sha256-yY7ZcAWbZEwHzxxkURK/S09SkCvv3C/5oGXeUOcJHh0="]];
const PREFIXE = 'kab-design-';
const CACHE = PREFIXE + '7dd72c6b4d6b';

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
