// Grand Forge offline cache. Pages: network first, then the saved copy. Other files: saved copy, refreshed in the background.
var C='gf-v1';
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||/\/(api|mqtt)\//.test(u.pathname)||/version\.json$/.test(u.pathname))return;
 var page=r.mode==='navigate'||/\.html$|\/(Player|GrandForge)$/.test(u.pathname);
 if(page){e.respondWith(fetch(r).then(function(res){if(res.ok){var c=res.clone();caches.open(C).then(function(k){k.put(r,c)})}return res}).catch(function(){return caches.match(r,{ignoreSearch:true})}));return}
 e.respondWith(caches.open(C).then(function(k){return k.match(r).then(function(hit){var net=fetch(r).then(function(res){if(res.ok)k.put(r,res.clone());return res}).catch(function(){return hit});return hit||net})}));
});
