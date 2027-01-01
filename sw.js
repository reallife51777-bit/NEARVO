const FN='https://aplrwkshlxvgddyyujdz.supabase.co/functions/v1/nearvo-push';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('push',e=>{const d=e.data?e.data.json():{title:'Nearvo',body:'New message'};
 e.waitUntil(Promise.all([self.registration.showNotification(d.title,{body:d.body,icon:'logo.png',badge:'logo.png',tag:(d.call?'call-':'msg-')+d.from,renotify:true,requireInteraction:!!d.call,vibrate:d.call?[600,300,600,300,600]:[200,100,200]}),
  d.ack?fetch(FN,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ack:d.ack,t:d.t})}).catch(()=>{}):0]))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});

/* keep the app on the phone: open from the saved copy, update it quietly */
const CACHE='nearvo-1',LIB='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url),root=new URL('./',self.location);
 const page=r.mode==='navigate'&&(u.origin+u.pathname===root.href||u.origin+u.pathname===root.href+'index.html');
 if(!page&&r.url!==LIB&&r.url!==root.href+'logo.png')return;
 const key=page?root.href:r.url,open=caches.open(CACHE),saved=open.then(c=>c.match(key));
 const fresh=()=>fetch(page?new Request(root.href,{cache:'no-cache'}):r).then(async res=>{if(res.ok||res.type==='opaque')await(await open).put(key,res.clone());return res});
 const net=saved.then(hit=>hit&&r.url===LIB?hit:fresh());
 e.respondWith(saved.then(hit=>hit||net));
 e.waitUntil(net.catch(()=>{}))});
