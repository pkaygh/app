self.addEventListener("install", e => {
    e.waitUntil(
        caches.open("portal").then(cache => {
            return cache.addAll(["index.html"]);
        })
    );
});