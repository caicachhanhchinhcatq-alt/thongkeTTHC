// Service worker tối thiểu để trình duyệt cho phép cài ứng dụng. Đặt cạnh index.html.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
