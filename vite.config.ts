import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative base so the same build works at a domain root and under a
  // GitHub Pages project path (/PacePulse/).
  base: './',
  build: {
    // Old Android System WebViews (Chromium 66 on Android 9) reject ?? and ?.
    target: ['es2017', 'chrome66']
  },
  plugins: [react()]
});
