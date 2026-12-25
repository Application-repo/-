/* أُزيلت النسخة الأولى: هذا الملف يمسح صفحتها المحفوظة ثم يُلغي نفسه. ملفات نسخة المطوّر لا تُمس. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.delete('sama-page-v2').then(()=>self.registration.unregister())));
