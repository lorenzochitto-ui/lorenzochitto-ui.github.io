{\rtf1\ansi\ansicpg1252\cocoartf2867
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 const CACHE_NAME = 'liyu-config-v1';\
const ASSETS = [\
  './',\
  './configuratore_liyu_multi_pianetti_v3.html',\
  './manifest.json',\
  // Se hai creato l'icona, togli il commento alla riga sotto:\
  // './icon.png',\
  \
  // Risorse esterne (CDN) da salvare per l'offline\
  'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',\
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'\
];\
\
self.addEventListener('install', (e) => \{\
  e.waitUntil(\
    caches.open(CACHE_NAME).then((cache) => \{\
      console.log('[Service Worker] Caching all assets');\
      return cache.addAll(ASSETS);\
    \})\
  );\
\});\
\
self.addEventListener('fetch', (e) => \{\
  e.respondWith(\
    caches.match(e.request).then((response) => \{\
      // Se \'e8 in cache, restituiscilo, altrimenti scaricalo\
      return response || fetch(e.request);\
    \})\
  );\
\});}