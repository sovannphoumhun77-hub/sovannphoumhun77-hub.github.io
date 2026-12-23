import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base path works on both username.github.io and custom domains
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    sourcemap: false,
  },
});
