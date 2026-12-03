import { createContext, useContext, useMemo, useRef, useState } from 'react';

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
  actividadesCompletadasRef.current = actividadesCompletadas;

  const completarActividad = (id) => {
    if (actividadesCompletadasRef.current.includes(id)) return false;
    setActividadesCompletadas((actuales) => [...actuales, id]);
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
