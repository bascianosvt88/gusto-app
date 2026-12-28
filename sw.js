/* Gusto APP service worker minimo: notifiche locali e predisposizione push */
self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function(e){
  var dati = {title:'Gusto · Paceco', body:'Novità da Gusto!'};
  try{ if(e.data) dati = Object.assign(dati, e.data.json()); }catch(err){}
  e.waitUntil(self.registration.showNotification(dati.title, {body:dati.body, tag:'gusto-push'}));
});
self.addEventListener('notificationclick', function(e){
  e.notification.close();
  e.waitUntil(clients.openWindow('./'));
});
