// Garde les jeux sur l'appareil pour y jouer sans connexion.
// En ligne : la version du site est prise d'abord, et la copie locale est mise à jour.
// Hors ligne (ou réseau trop lent) : la copie locale est servie.
const CACHE='jeux-3d-v1';
const ici=p=>new URL(p,self.registration.scope).href;
const FICHIERS=[
  'index.html','manifest.webmanifest','images/icone-192.png','images/icone-512.png','images/icone-masque.png',
  'images/motocross.jpg','images/adjuge.jpg','images/pirates.jpg','images/eldoria.jpg','images/labo.jpg',
  'motocross/index.html','adjuge/index.html','pirates/index.html','eldoria/index.html','labo/index.html',
  'lib/three.min.js','lib/polices.css',
  'lib/polices/barlow-latin-400-normal.woff2','lib/polices/barlow-latin-600-normal.woff2',
  'lib/polices/barlow-condensed-latin-600-normal.woff2','lib/polices/barlow-condensed-latin-800-normal.woff2',
  'lib/polices/ibm-plex-mono-latin-400-normal.woff2','lib/polices/ibm-plex-mono-latin-500-normal.woff2','lib/polices/ibm-plex-mono-latin-600-normal.woff2',
  'lib/polices/space-grotesk-latin-400-normal.woff2','lib/polices/space-grotesk-latin-500-normal.woff2','lib/polices/space-grotesk-latin-600-normal.woff2'
];
const ATTENTE=4000;

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE)
    .then(c=>c.addAll(FICHIERS.map(f=>new Request(ici(f),{cache:'no-cache'}))))
    .then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys()
    .then(l=>Promise.all(l.filter(n=>n.startsWith('jeux-3d-')&&n!==CACHE).map(n=>caches.delete(n))))
    .then(()=>self.clients.claim()));
});

// Les jeux chargent three.js et leurs polices depuis internet : on donne la copie locale.
function copieLocale(u){
  if(u.hostname==='cdnjs.cloudflare.com'&&u.pathname.endsWith('/three.js/r128/three.min.js'))return ici('lib/three.min.js');
  if(u.hostname==='fonts.googleapis.com')return ici('lib/polices.css');
  return null;
}

async function locale(url,req){
  return await caches.match(url)||fetch(req);
}

async function reseauPuisCopie(e,url){
  const cache=await caches.open(CACHE);
  const reseau=fetch(url,{cache:'no-cache'}).then(async r=>{
    if(r.ok)await cache.put(url,r.clone());
    return r;
  });
  e.waitUntil(reseau.catch(()=>{}));
  const copie=await cache.match(url);
  if(!copie)return reseau;
  const lent=new Promise(ok=>setTimeout(ok,ATTENTE,copie));
  return Promise.race([reseau.then(r=>r.ok?r:copie,()=>copie),lent]);
}

self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url),l=copieLocale(u);
  if(l){e.respondWith(locale(l,e.request));return}
  u.search=u.hash='';
  if(u.pathname.endsWith('/'))u.pathname+='index.html';
  if(FICHIERS.some(f=>ici(f)===u.href))e.respondWith(reseauPuisCopie(e,u.href));
});
