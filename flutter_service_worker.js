'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "d2c5871f8ae0585199758923ef652000",
"assets/AssetManifest.bin.json": "8f8d91c62cbaa733adc9cc6aac858a34",
"assets/AssetManifest.json": "b5fc5235d406f9b732c44997c76d5824",
"assets/assets/images/0001.png": "f02b281105b3524466cd20b6f992d3ad",
"assets/assets/images/0002.png": "43c1231542d4eb4abd25453ee7ca2669",
"assets/assets/images/0003.jpeg": "da7b8a06adab17e96974617af5ff6d4b",
"assets/assets/images/0004.png": "89f0c302c7d933e29aaf57a5648bdd71",
"assets/assets/images/0005.jpeg": "46fa16a02aa83bf0d5ca4d7ff8caf8fa",
"assets/assets/images/0006.jpeg": "7a2c4c36b48ddb3953594ffaca06a0a0",
"assets/assets/images/0007.jpeg": "e16ce28a215cea2826ed930a5321c1a6",
"assets/assets/images/0008.jpeg": "afb12a9f19abe3c16925f473fa963b17",
"assets/assets/images/0009.jpeg": "ce12e91935dc57ae5bd69cd85090278d",
"assets/assets/images/0023.jpeg": "bbc67ec80fa49696435d24280193c360",
"assets/assets/images/0024.jpeg": "c69cde46fd97b5cd65f2e7e3f6281314",
"assets/assets/images/0029.jpeg": "af7fe2cd0f6bbcf97ba9633a7b79384b",
"assets/assets/images/0030.jpeg": "d68d36a9953bec6a81c928bb5e34f339",
"assets/assets/images/0031.jpeg": "8cf92580f2a14705088b5ac51036ba35",
"assets/assets/images/0032.jpeg": "74842a3a5543fcead6672f2e6cf42de1",
"assets/assets/images/0037.jpeg": "e86075363e2c07e54bf559cd9617f175",
"assets/assets/images/0038.jpeg": "cc4299660e26395c9b571dffb3cf24c5",
"assets/assets/images/0043.jpeg": "3b2a318107743d6e0697db169fab56e8",
"assets/assets/images/0044.jpeg": "df58864ee36d00a0353a5d5be1bc926c",
"assets/assets/images/0045.jpeg": "38988b03c193a92d6453cbb105740c8c",
"assets/assets/images/0046.jpeg": "b6555c9d82279283bcf86392652cc222",
"assets/assets/images/0047.jpeg": "a48c22cfd41329949dc5852c7e46a1a3",
"assets/assets/images/0054.jpeg": "6d23d301aa2ad8aee3349da0f55d9d01",
"assets/assets/images/0055.jpeg": "0a2413d680fc2cea116e889839504de0",
"assets/assets/images/0058.jpeg": "f106935fb2f4df5a1b76148c5ca4125b",
"assets/assets/images/0059.jpeg": "7c878e0c8a34a7a54a7f010c79f3b6fa",
"assets/assets/images/0060.jpeg": "cdd9740849805cefa03a99ce481a71ac",
"assets/assets/images/0069.jpeg": "c0a06c787a1918d901653f2fd6804ac9",
"assets/assets/images/0077.jpeg": "018f76ac8b39713e243c77aa7e647614",
"assets/assets/images/0078.jpeg": "4370d3f8cec639645f808b4a55a5e09b",
"assets/assets/images/0144.jpeg": "bf373f541ff3dadd638126a4248e7b92",
"assets/assets/images/0145.jpeg": "0efa4df21302c023682ab6a95179a47e",
"assets/assets/images/0146.jpeg": "30fdd52c45db435918e2ef0a4f57a6d8",
"assets/assets/images/0150.jpeg": "019521f52185be455b43c1cf6747da68",
"assets/assets/images/0151.jpeg": "c5fe4a625f1abe7f8ce07c289ebda3d1",
"assets/assets/images/pikachu.jpeg": "51e247b76af58dd6f1cbc8bed7a65695",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "d523084bf10b418c8f4c907f66ae1b55",
"assets/NOTICES": "31306cfe50cdce5d30a61f483f7f279d",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "86e461cf471c1640fd2b461ece4589df",
"canvaskit/canvaskit.js.symbols": "68eb703b9a609baef8ee0e413b442f33",
"canvaskit/canvaskit.wasm": "efeeba7dcc952dae57870d4df3111fad",
"canvaskit/chromium/canvaskit.js": "34beda9f39eb7d992d46125ca868dc61",
"canvaskit/chromium/canvaskit.js.symbols": "5a23598a2a8efd18ec3b60de5d28af8f",
"canvaskit/chromium/canvaskit.wasm": "64a386c87532ae52ae041d18a32a3635",
"canvaskit/skwasm.js": "f2ad9363618c5f62e813740099a80e63",
"canvaskit/skwasm.js.symbols": "80806576fa1056b43dd6d0b445b4b6f7",
"canvaskit/skwasm.wasm": "f0dfd99007f989368db17c9abeed5a49",
"canvaskit/skwasm_st.js": "d1326ceef381ad382ab492ba5d96f04d",
"canvaskit/skwasm_st.js.symbols": "c7e7aac7cd8b612defd62b43e3050bdd",
"canvaskit/skwasm_st.wasm": "56c3973560dfcbf28ce47cebe40f3206",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"flutter_bootstrap.js": "63cbcf7a6cc73b0ddabf192cf40a9f9d",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "72b182b99c3c6f3b00e0232e9f7317fa",
"/": "72b182b99c3c6f3b00e0232e9f7317fa",
"main.dart.js": "60ebdd8e12fee866416dddecff13574c",
"manifest.json": "b49eb4db89c2e203099fc09d30fb06f7",
"version.json": "0860c149387a12adb67531442b5eb75e"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
