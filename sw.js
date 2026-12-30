// Hors ligne : pages et données prises en ligne si le réseau répond vite, sinon la dernière copie ; photos gardées une fois vues.
// Si la copie affichée était ancienne, la page est prévenue (« neuf ») et se recharge.
const NOM='piece-',C=NOM+'bdcd8639',F=["./","index.html","manifest.webmanifest","icone-180.png","icone-192.png","gabarito-400.woff2","gabarito-600.woff2","gabarito-800.woff2","three.min.js","OrbitControls.js","photos.js","ajouts.js","img/applique.jpg","img/arc.jpg","img/arche.jpg","img/baleine.jpg","img/biblio.jpg","img/branches.jpg","img/bras.jpg","img/calendrier.jpg","img/canapeb.jpg","img/chien.jpg","img/colonne.jpg","img/compo.jpg","img/couteaux.jpg","img/cubes.jpg","img/cubit.jpg","img/cuir.jpg","img/damier.jpg","img/diffuseur.jpg","img/dock.jpg","img/enceintes.jpg","img/encens.jpg","img/etmur.jpg","img/frigo.jpg","img/fusee.jpg","img/galet.jpg","img/hoodie.jpg","img/hopti.jpg","img/horloge.jpg","img/inter.jpg","img/izakaya.jpg","img/lampeb.jpg","img/lampen.jpg","img/lampeo.jpg","img/lampes.jpg","img/metro.jpg","img/meubletv.jpg","img/miroir.jpg","img/miroirs.jpg","img/nuage.jpg","img/passoire.jpg","img/plateau.jpg","img/platine.jpg","img/pliante.jpg","img/poubelle.jpg","img/projo.jpg","img/pull.jpg","img/puma.jpg","img/raye.jpg","img/requin.jpg","img/sdb.jpg","img/store.jpg","img/sushi.jpg","img/suspp.jpg","img/suspr.jpg","img/table.jpg","img/tasses.jpg","img/tnoire.jpg","img/totoro.jpg","img/tronde.jpg","img/tshirt.jpg","img/tverre.jpg","img/uten.jpg","img/vaisseaux.jpg","img/vase.jpg","img/vasev.jpg","img/veste.jpg","img/vitrine.jpg","img/xgimi.jpg"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const v=(await caches.keys()).filter(x=>x.startsWith(NOM)&&x!==C);await Promise.all(v.map(x=>caches.delete(x)));await self.clients.claim();
  if(v.length)(await self.clients.matchAll({type:'window'})).forEach(w=>w.postMessage('neuf'))})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  let vieux=false;
  e.respondWith((async()=>{const c=await caches.open(C),g=await c.match(e.request,{ignoreSearch:true});
    if(g&&/\.(jpg|png|woff2)$/.test(u.pathname))return g;
    const net=fetch(u.href,{cache:'no-cache'}).then(async r=>{if(r.ok){await c.put(e.request,r.clone());if(vieux&&g.headers.get('etag')!==r.headers.get('etag'))(await self.clients.matchAll({type:'window'})).forEach(w=>w.postMessage('neuf'))}return r});
    e.waitUntil(net.catch(()=>{}));
    if(!g)return net;
    try{const r=await Promise.race([net,new Promise((_,n)=>setTimeout(n,3000))]);if(r.ok)return r}catch(x){}
    vieux=true;return g;
  })())});
