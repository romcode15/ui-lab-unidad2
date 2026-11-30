// ESTADO COMPARTIDO CON CONTEXT API (Unidad 2.2.2)
// Context evita transportar las mismas props por muchos componentes intermedios.
// El proveedor se coloca alrededor de App en src/main.jsx.
import { createContext, useContext, useMemo, useRef, useState } from 'react';

// Valor inicial null: permite detectar si se consume el contexto sin Provider.
const AppStateContext = createContext(null);

export function AppStateProvider({ children }) {
  // Estado global EN MEMORIA: sobrevive a cambios de ruta, pero no a una recarga.
  const [favoritos, setFavoritos] = useState([]);

  // IDs de las actividades académicas que el usuario ya completó.
  // Sobrevive a la navegación SPA; se reinicia con F5 (sin persistencia).
  const [actividadesCompletadas, setActividadesCompletadas] = useState([]);

  // Actualización inmutable: se genera un arreglo nuevo en lugar de modificar
  // el existente. La función recibe el estado más reciente ("actuales").
  const alternarFavorito = (nombre) => {
    setFavoritos((actuales) =>
      actuales.includes(nombre)
        ? actuales.filter((elemento) => elemento !== nombre) // Quitar
        : [...actuales, nombre] // Agregar
    );
  };

  // Marca una actividad como completada (solo agrega; no revierte).
  // Retorna true si fue una transición real (pendiente → completada).
  // Usamos la referencia mutable para leer el valor actual sin depender del
  // closure del setter funcional (que no garantiza el retorno booleano).
  const actividadesCompletadasRef = useRef([]);
  actividadesCompletadasRef.current = actividadesCompletadas;

  const completarActividad = (id) => {
    if (actividadesCompletadasRef.current.includes(id)) return false;
    setActividadesCompletadas((actuales) => [...actuales, id]);
    return true;
  };

  // useMemo mantiene estable el objeto de contexto entre renders mientras
  // ninguna de las dependencias cambie.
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

// Hook personalizado: se usa igual en EstadoPage, RetosPage y App (menú lateral).
export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) throw new Error('useAppState requiere AppStateProvider');
  return context;
}
