/* =========================================================
   Service Worker
   ---------------------------------------------------------
   - App Shell (HTML, CSS, JS, Icons) ক্যাশ করে রাখে -> অফলাইনেও অ্যাপ খুলবে
   - Network-first for Firebase (সবসময় সবচেয়ে নতুন ডাটা চেষ্টা করবে)
   - Cache-first for static assets (দ্রুত Loading)
   - Background Sync ইভেন্ট হ্যান্ডেল করে (ইন্টারনেট ফিরলে queue প্রসেস)
   ========================================================= */

const CACHE_VERSION = "bms-cache-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./login.html",
  "./dashboard.html",
  "./manifest.json",
  "./assets/css/style.css",
  "./assets/css/login.css",
  "./assets/css/layout.css",
  "./assets/js/app.js",
  "./assets/js/auth.js",
  "./assets/js/db.js",
  "./assets/js/firebase-config.js",
  "./assets/js/layout.js",
  "./assets/js/dashboard.js",
  "./assets/images/owner-placeholder.png",
  "./icons/icon-72.png",
  "./icons/icon-96.png",
  "./icons/icon-128.png",
  "./icons/icon-144.png",
  "./icons/icon-152.png",
  "./icons/icon-192.png",
  "./icons/icon-384.png",
  "./icons/icon-512.png"
];

// --- ইনস্টল: App Shell ক্যাশ করা ---
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

// --- অ্যাক্টিভেট: পুরনো ক্যাশ পরিষ্কার করা ---
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_VERSION)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// --- ফেচ: রিকোয়েস্ট হ্যান্ডেল করা ---
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  // Firebase / বহিরাগত API রিকোয়েস্ট নেটওয়ার্ক দিয়ে চেষ্টা করবে, ব্যর্থ হলে বাদ দেবে
  // (Firestore নিজেই তার offline persistence সামলায়, তাই SW এখানে হস্তক্ষেপ করে না)
  if (
    url.hostname.includes("firebaseio.com") ||
    url.hostname.includes("googleapis.com") ||
    url.hostname.includes("firestore.googleapis.com") ||
    url.hostname.includes("gstatic.com")
  ) {
    event.respondWith(
      fetch(event.request).catch(() => caches.match(event.request))
    );
    return;
  }

  // App Shell / স্ট্যাটিক ফাইল: Cache-first, ব্যাকগ্রাউন্ডে আপডেট
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});

// --- Background Sync: ইন্টারনেট ফিরলে queue প্রসেস করার সিগন্যাল ---
self.addEventListener("sync", (event) => {
  if (event.tag === "bms-sync-queue") {
    event.waitUntil(
      self.clients.matchAll().then((clients) => {
        clients.forEach((client) =>
          client.postMessage({ type: "BMS_TRIGGER_SYNC" })
        );
      })
    );
  }
});

// --- পুশ নোটিফিকেশন (Low Stock Alert, Due Reminder ইত্যাদির জন্য ভবিষ্যতে ব্যবহৃত হবে) ---
self.addEventListener("push", (event) => {
  const data = event.data ? event.data.json() : {};
  const title = data.title || "ব্যবসা ম্যানেজমেন্ট সফটওয়্যার";
  const options = {
    body: data.body || "",
    icon: "/icons/icon-192.png",
    badge: "/icons/icon-96.png"
  };
  event.waitUntil(self.registration.showNotification(title, options));
});
