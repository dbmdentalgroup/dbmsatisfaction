// DBM Patient Feedback: lets phones, tablets and computers install the app icon.
// Nothing is stored here; every page load comes fresh from the internet.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<body style="margin:0;background:#000;color:#fff;font-family:Arial,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;text-align:center;padding:24px">' +
    '<div>No internet connection.<br><br>Connect to Wi-Fi or mobile data, then open DBM Feedback again.</div>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
