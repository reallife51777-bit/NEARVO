const FN='https://aplrwkshlxvgddyyujdz.supabase.co/functions/v1/nearvo-push';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('push',e=>{const d=e.data?e.data.json():{title:'Nearvo',body:'New message'};
 e.waitUntil(Promise.all([self.registration.showNotification(d.title,{body:d.body,icon:'logo.png',badge:'logo.png',tag:(d.call?'call-':'msg-')+d.from,renotify:true,requireInteraction:!!d.call,vibrate:d.call?[600,300,600,300,600]:[200,100,200]}),
  d.ack?fetch(FN,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ack:d.ack,t:d.t})}).catch(()=>{}):0]))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
