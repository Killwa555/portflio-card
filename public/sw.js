const CACHE_NAME = "csbeast-v1";

// التثبيت الفوري
self.addEventListener("install", (event) => {
    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    event.waitUntil(clients.claim());
});

// استراتيجية: Cache First, then Network (احفظ كل شيء يمر عليك)
self.addEventListener("fetch", (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            // 1. إذا الملف موجود في الكاش، هاته مباشرة
            if (response) {
                return response;
            }

            // 2. إذا غير موجود، حمله من النت واحفظ نسخة منه في الكاش للمرة القادمة
            return fetch(event.request).then((networkResponse) => {
                return caches.open(CACHE_NAME).then((cache) => {
                    cache.put(event.request, networkResponse.clone());
                    return networkResponse;
                });
            });
        })
    );
});