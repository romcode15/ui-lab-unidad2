// Configuración común de las pruebas (cargada desde vite.config.js).
// jest-dom amplía expect con aserciones del DOM como toBeInTheDocument().
import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// Vitest no expone afterEach globalmente; registrar la limpieza explícitamente
// evita que el DOM de un caso contamine las búsquedas del siguiente.
afterEach(cleanup);
