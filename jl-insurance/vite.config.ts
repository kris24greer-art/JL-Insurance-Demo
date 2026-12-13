import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Inline compact local team portraits (16-25 KB WebP) and team group photo (72 KB WebP)
    assetsInlineLimit: 100000,
  },
});
