import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Transforme le site en PWA : un "service worker" garde une copie de l'application
    // pour qu'elle s'ouvre même sans connexion.
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'Musée des réussites de l’Humanité (2006-2046)',
        short_name: 'Musée 2046',
        description: 'Musée virtuel bilingue, utilisable hors connexion pendant la traversée sous la Manche.',
        lang: 'fr',
        theme_color: '#4338ca',
        background_color: '#f8fafc',
        display: 'standalone',
        start_url: '/',
        icons: [{ src: 'favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,webmanifest}'],
        navigateFallback: '/index.html',
        runtimeCaching: [
          {
            // Les images envoyées dans Strapi : gardées en cache une fois vues
            urlPattern: ({ url }) => url.pathname.startsWith('/uploads/'),
            handler: 'CacheFirst',
            options: { cacheName: 'images-musee', expiration: { maxEntries: 100 } },
          },
        ],
      },
      devOptions: { enabled: false },
    }),
  ],
})
