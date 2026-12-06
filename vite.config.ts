import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_');
  const rawBase = env.VITE_BASE_PATH || '/';
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        base,
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
          navigateFallback: `${base}index.html`,
          cleanupOutdatedCaches: true,
        },
        manifest: {
          name: 'VisioCortex Kid · 親子認知與手眼協調遊戲',
          short_name: 'VisioCortex Kid',
          description: '專為 3～5 歲幼兒與家長設計的離線優先、零追蹤親子認知與手眼協調教育遊戲',
          start_url: base,
          scope: base,
          display: 'standalone',
          background_color: '#FFFDF7',
          theme_color: '#FF8A5B',
          icons: [
            {
              src: `${base}icon.svg`,
              sizes: 'any',
              type: 'image/svg+xml',
              purpose: 'any maskable',
            },
          ],
        },
      }),
    ],
  };
});
