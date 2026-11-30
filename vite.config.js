// VITE + VITEST: se comparten la configuración y los plugins del proyecto.
// `npm run dev` inicia Vite; `npm test` ejecuta Vitest una sola vez.
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Traduce JSX y habilita la integración de React con Vite.
  plugins: [react()],
  test: {
    // jsdom simula las APIs básicas de un navegador en entorno Node.
    environment: 'jsdom',
    // Prepara aserciones adicionales para todos los casos de prueba.
    setupFiles: ['./src/test/setup.js'],
    css: true,
    restoreMocks: true,
  },
});
