import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        // Separate the content catalogue from React and the presentation layer.
        manualChunks(id) {
          const modulePath = id.replaceAll('\\', '/');
          if (modulePath.includes('/node_modules/')) return 'vendor';
          if (/\/src\/content\/(prezlo-insights|isra-cence-insights)\.json$/.test(modulePath)) return 'published-insights';
          if (modulePath.includes('/src/content/')) return 'site-content';
        },
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5000,
    allowedHosts: true,
  },
});
