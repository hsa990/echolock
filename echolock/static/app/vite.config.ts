import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

// `--mode preview-local` swaps @forge/bridge for an in-browser mock that runs the REAL engine on the
// generated controlled-test evidence. It is clearly labelled in the UI and is never deployed.
export default defineConfig(({ mode }) => ({
  root: fileURLToPath(new URL('.', import.meta.url)),
  base: './',
  plugins: [react()],
  resolve: mode === 'preview-local' ? { alias: { '@forge/bridge': fileURLToPath(new URL('./src/preview/bridge-mock.ts', import.meta.url)) } } : {},
  define: { __PREVIEW__: JSON.stringify(mode === 'preview-local') },
  build: { outDir: mode === 'preview-local' ? 'build-preview' : 'build', emptyOutDir: true },
  server: { port: 5178, fs: { allow: ['../..'] } },
}));
