const CACHE_NAME = 'quran-golden-v1';
const ASSETS_TO_CACHE = [
  'Index.html',
  'style.css',
  'theme.css',
  'fonts.css',
  'script.js',
  'data.js',
  'data/quran_all.js',
  'data/translation_en.js',
  'icon.png',
  'splash.png',
  'assets/alarm.mp3',
  'assets/adhan_makkah.mp3',
  'assets/iqama.mp3',
  'assets/fontawesome/css/all.min.css'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  
  // التعامل مع طلبات الملفات الصوتية (قد تحتوي على Range headers)
  if (url.pathname.endsWith('.mp3')) {
    event.respondWith(
      caches.match(event.request).then((response) => {
        if (response) {
          // إذا كان هناك Range header، نحتاج لمعاملة خاصة (اختياري لبعض المتصفحات ولكنه أفضل للموثوقية)
          if (event.request.headers.has('range')) {
            return response.arrayBuffer().then(buffer => {
              const range = event.request.headers.get('range');
              const parts = range.replace(/bytes=/, "").split("-");
              const start = parseInt(parts[0], 10);
              const end = parts[1] ? parseInt(parts[1], 10) : buffer.byteLength - 1;
              const chunk = buffer.slice(start, end + 1);
              
              return new Response(chunk, {
                status: 206,
                statusText: 'Partial Content',
                headers: {
                  'Content-Type': 'audio/mpeg',
                  'Content-Range': `bytes ${start}-${end}/${buffer.byteLength}`,
                  'Content-Length': chunk.byteLength,
                }
              });
            });
          }
          return response;
        }
        return fetch(event.request);
      })
    );
    return;
  }

  // الطلبات الأخرى العادية
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});

