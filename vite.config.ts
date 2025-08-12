import tailwindcss from '@tailwindcss/vite';
import velite from '@velite/plugin-vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), velite()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '#velite': path.resolve(__dirname, '.velite')
    }
  },
  server: {
    port: 3000
  }
});
