import { defineConfig } from 'vite';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      input: {
        main: resolve(projectRoot, 'index.html'),
        teacherPanel: resolve(projectRoot, 'teacher-panel.html')
      }
    }
  },
  server: {
    port: 3000,
    open: true
  }
});
