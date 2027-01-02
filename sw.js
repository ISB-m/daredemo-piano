const CACHE_NAME = "daredemo-piano-v18";
const NAMES = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const BRIGHT_SAMPLES = [];
for (let midi = 52; midi <= 100; midi++) {
  const oct = Math.floor(midi / 12) - 1;
  BRIGHT_SAMPLES.push(`./samples_bright/${NAMES[midi % 12]}${oct}.mp3`);
}

const ASSETS = [
  "./",
  "./index.html",
  "./style.css?v=18",
  "./audio.js?v=18",
  "./songs/registry.js?v=18",
  "./songs/donguri.js?v=18",
  "./songs/pompom.js?v=18",
  "./songs/sanpo.js?v=18",
  "./songs/birthday.js?v=18",
  "./songs/pipipao.js?v=18",
  "./songs/soremoiine.js?v=18",
  "./songs/summer.js?v=18",
  "./songs/oklahoma.js?v=18",
  "./app.js?v=18",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./sfx/applause.mp3",
  "./sfx/boing.mp3",
  "./sfx/chime.mp3",
  "./sfx/waterdrop.mp3",
  "./sfx/glock_C6.mp3",
  "./sfx/glock_D6.mp3",
  "./sfx/glock_E6.mp3",
  "./sfx/glock_G6.mp3",
  "./sfx/glock_A6.mp3",
  "./sfx/glock_C7.mp3",
  ...BRIGHT_SAMPLES
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  // ページ本体はオンライン時に最新を取得し、オフライン時はキャッシュから起動
  if (e.request.mode === "navigate") {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put("./index.html", copy));
          return res;
        })
        .catch(() => caches.match("./index.html").then((r) => r || caches.match("./")))
    );
    return;
  }
  // 音源・画像・スクリプトはキャッシュ優先（高速＆完全オフライン対応）
  e.respondWith(
    caches.match(e.request).then(
      (cached) =>
        cached ||
        fetch(e.request).then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(e.request, copy));
          }
          return res;
        })
    )
  );
});
