import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    proxy: { '/api': { target: 'http://127.0.0.1:4000', changeOrigin: true } },
  },
  preview: { host: '0.0.0.0', port: 4173 },
  build: {
    target: 'es2022',
    sourcemap: false,
    cssCodeSplit: true,
    rollupOptions: {
      onwarn(warning, warn) {
        const source = warning.id?.replaceAll('\\', '/') ?? '';
        const knownZodAnnotation =
          warning.code === 'INVALID_ANNOTATION' &&
          source.includes('/node_modules/zod/') &&
          warning.message.includes('@__PURE__');
        if (!knownZodAnnotation) warn(warning);
      },
      output: {
        manualChunks: { 'motion-vendor': ['framer-motion'], 'router-vendor': ['react-router'] },
      },
    },
  },
});
