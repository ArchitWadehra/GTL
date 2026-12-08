import { defineConfig } from 'vite';

// base: './' makes the built game work from any folder or website path.
export default defineConfig({
  base: './',
  server: { port: 5173, open: false },
  build: { chunkSizeWarningLimit: 2000 },
});
