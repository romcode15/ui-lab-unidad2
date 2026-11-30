// PUNTO DE ENTRADA (UNIDAD 2)
// Aquí se crea una única aplicación React dentro del elemento #root de index.html.
// No se recarga todo el documento HTML al cambiar entre las vistas de la SPA.
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AppStateProvider } from './context/AppStateContext.jsx';

// Este import registra el Web Component nativo <demo-slots> en el navegador.
// Es un import "por efecto secundario": no necesitamos importar una función.
import './components/demoSlots.js';
import App from './App.jsx';
import './styles.css';

// EXPERIMENTO: StrictMode se omite SOLO en esta demostración de ciclo de vida.
// En desarrollo, StrictMode puede repetir intencionadamente efectos de montaje
// y limpieza, lo que complicaría comparar la bitácora del primer experimento.
// En aplicaciones reales se recomienda utilizar StrictMode para detectar problemas.
createRoot(document.getElementById('root')).render(
  // BrowserRouter interpreta rutas como /ciclo sin solicitar páginas HTML nuevas.
  <BrowserRouter>
    {/* El proveedor envuelve todas las rutas: así el estado global se comparte. */}
    <AppStateProvider>
      <App />
    </AppStateProvider>
  </BrowserRouter>
);
