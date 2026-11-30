import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import svgr from 'vite-plugin-svgr';

const src = (dir: string) =>
  fileURLToPath(new URL(`./src/${dir}`, import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      _assets: src('assets'),
      _components: src('components'),
      _modules: src('modules'),
      _style: src('style'),
      _types: src('types'),
      _utils: src('utils'),
    },
  },
  plugins: [svgr(), react()],
  // The lazy 3D chunk is three.js itself: large, but loaded in the background.
  build: { chunkSizeWarningLimit: 1200 },
});
