// EXPERIMENTO DE TREE SHAKING (Unidad 2.3.1)
// Compara las exportaciones usadas y no usadas después de npm run build.

// Esta función se importa en InicioPage: el bundler debe incluirla.
export function tituloVisible(texto) {
  return texto.trim().toUpperCase();
}

// Esta función NO se importa en ningún módulo de la aplicación.
// En un build de producción, Vite/Rollup normalmente la elimina del bundle.
// Prueba: busca MARCADOR_INUTIL_ELIMINABLE_2026 dentro de dist/assets/.
export function ejemploNoUsado() {
  return 'MARCADOR_INUTIL_ELIMINABLE_2026';
}
