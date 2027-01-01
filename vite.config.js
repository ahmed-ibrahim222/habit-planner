import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Makes the app installable and lets it open without internet.
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Habit Planner',
        short_name: 'Habits',
        description: 'Check off daily habits and plan the year.',
        display: 'standalone',
        background_color: '#0d1226',
        theme_color: '#0d1226',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png}', '**/inter-latin-wght-normal*.woff2'] },
    }),
  ],
})
