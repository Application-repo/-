/* سمّاع: يخلي الموقع يشتغل بدون إنترنت، ويجيب آخر نسخة أول ما يكون فيه إنترنت */
const PAGE='samabeta-page-v1',FILES='sama-files-v1';
const CORE=['./','index.html','manifest.json','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(PAGE).then(c=>c.addAll(CORE)).catch(()=>{}));self.skipWaiting()});
const SHARH=[];
// صفحات الشرح تنزل بالخلفية عشان تشتغل بدون إنترنت
const warm=async()=>{const c=await caches.open(FILES);for(const f of SHARH){try{if(!await c.match(f)){const r=await fetch(f);if(r.ok)await c.put(f,r)}}catch(e){}}};
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim());warm()});
const fresh=async req=>{const c=await caches.open(PAGE);
  try{const r=await fetch(req.mode==='navigate'?new Request(req.url,{cache:'no-store',credentials:'same-origin'}):new Request(req,{cache:'no-store'}));if(r.ok)c.put(req,r.clone());return r}
  catch(e){return (await c.match(req,{ignoreSearch:true}))||(req.mode==='navigate'?await c.match('index.html'):Response.error())}};
const kept=async req=>{const c=await caches.open(FILES),hit=await c.match(req);if(hit)return hit;
  const r=await fetch(req);if(r.ok&&r.status===200)c.put(req,r.clone());return r};
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const u=new URL(req.url);
  if(u.pathname.endsWith('version.json'))return;
  if(u.origin===location.origin){
    if(req.headers.has('range')||/\.mp3$/.test(u.pathname))return; // الصوت ينحفظ داخل التطبيق نفسه
    if(req.mode==='navigate'||/\.(html|json)$/.test(u.pathname)||u.pathname.endsWith('/'))return e.respondWith(fresh(req));
    return e.respondWith(kept(req))}
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(kept(req))});
