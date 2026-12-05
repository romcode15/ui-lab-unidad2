import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { emitirActividadCompletada, escucharActividadesCompletadas } from '../lib/eventBus.js';
import { puntuacionStore } from '../lib/observableStore.js';

const AppStateContext = createContext(null);

export function AppStateProvider({ children }) {
  const [favoritos, setFavoritos] = useState([]);
  const [actividadesCompletadas, setActividadesCompletadas] = useState([]);

  const alternarFavorito = (nombre) => {
    setFavoritos((actuales) =>
      actuales.includes(nombre)
        ? actuales.filter((elemento) => elemento !== nombre)
        : [...actuales, nombre]
    );
  };

  const actividadesCompletadasRef = useRef([]);

  useEffect(() => escucharActividadesCompletadas(() => puntuacionStore.sumar()), []);

  const completarActividad = (id) => {
    if (actividadesCompletadasRef.current.includes(id)) return false;
    // La guarda cambia inmediatamente: dos llamadas en el mismo lote de
    // React deben observar ya la primera transición, antes del siguiente render.
    const siguientes = [...actividadesCompletadasRef.current, id];
    actividadesCompletadasRef.current = siguientes;
    setActividadesCompletadas(siguientes);
    emitirActividadCompletada(id);
    return true;
  };

  const value = useMemo(
    () => ({ favoritos, alternarFavorito, actividadesCompletadas, completarActividad }),
    [favoritos, actividadesCompletadas]
  );

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) throw new Error('useAppState requiere AppStateProvider');
  return context;
}
