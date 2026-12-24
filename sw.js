// Grand Forge offline cache. Pages: the saved copy at once if there is one (so repeat visits open instantly), refreshed in the background;
// the page's own new-version banner then offers a reload. Without a saved copy: the network. Other files: saved copy, refreshed in the background.
var C='gf-v2';
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||/\/(api|mqtt)\//.test(u.pathname)||/version\.json$/.test(u.pathname))return;
 var page=r.mode==='navigate'||/\.html$|\/(Player|GrandForge)$/.test(u.pathname);
 if(page){e.respondWith(caches.open(C).then(function(k){return k.match(r,{ignoreSearch:true}).then(function(hit){var net=fetch(r).then(function(res){if(res.ok)k.put(r,res.clone());return res}).catch(function(){return hit});return hit||net})}));return}
 e.respondWith(caches.open(C).then(function(k){return k.match(r).then(function(hit){var net=fetch(r).then(function(res){if(res.ok)k.put(r,res.clone());return res}).catch(function(){return hit});return hit||net})}));
});
