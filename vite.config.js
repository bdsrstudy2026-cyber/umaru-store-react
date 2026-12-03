import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' permite publicar la carpeta dist en cualquier hosting estático
export default defineConfig({
  base: '/umaru-store-react/',
  plugins: [react()],
  test: {
    environment: 'node',
  },
});
