// 예전 주소의 오프라인 캐시를 지우고 스스로 해제한 뒤, 열린 창을 새 주소로 보냄
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('audio-extractor-')).map((k) => caches.delete(k)));
    await self.registration.unregister();
    const wins = await self.clients.matchAll({ type: 'window' });
    wins.forEach((w) => w.navigate('https://sean1808.github.io/edulift-voice/'));
  })());
});
