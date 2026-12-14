import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/dsa-without-code/',
  plugins: [react()],
  resolve: {
    alias: { '@dsa-without-code': new URL('./src', import.meta.url).pathname },
  },
});
