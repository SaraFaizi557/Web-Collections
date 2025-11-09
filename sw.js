const CACHE_NAME = 'web-icon-collections-cache-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/index.tsx',
  '/App.tsx',
  '/types.ts',
  '/constants.tsx',
  '/freelanceConstants.tsx',
  '/educationalConstants.tsx',
  '/informationalConstants.tsx',
  '/ecommerceConstants.tsx',
  '/blogConstants.tsx',
  '/portfolioConstants.tsx',
  '/pakistanGovernmentConstants.tsx',
  '/nonprofitConstants.tsx',
  '/entertainmentConstants.tsx',
  '/quranRecitationConstants.tsx',
  '/quranTafsirConstants.tsx',
  '/punjabEducationalConstants.tsx',
  '/universityConstants.tsx',
  '/forumConstants.tsx',
  '/webAppsConstants.tsx',
  '/components/Navbar.tsx',
  '/components/SocialIconCard.tsx',
  '/components/Filter.tsx',
  '/assets/icon.svg',
  'https://cdn.tailwindcss.com/',
  'https://aistudiocdn.com/react@^19.2.0',
  'https://aistudiocdn.com/react-dom@^19.2.0/',
  'https://aistudiocdn.com/react@^19.2.0/'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache');
        // Add all URLs to cache, but don't fail the install if one of the CDN links fails
        const cachePromises = urlsToCache.map(urlToCache => {
            return cache.add(urlToCache).catch(err => {
                console.warn(`Failed to cache ${urlToCache}:`, err);
            });
        });
        return Promise.all(cachePromises);
      })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});

self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});