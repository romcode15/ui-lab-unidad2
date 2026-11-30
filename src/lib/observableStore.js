// PATRÓN OBSERVER: store externo a React (Unidad 2.2.3)
// A diferencia de EventBus, este objeto conserva un estado consultable
// (snapshot) y además notifica a los observadores cuando cambia.
let snapshot = Object.freeze({ puntos: 0 });
const listeners = new Set(); // Set impide que se duplique el mismo callback.

export const puntuacionStore = {
  // useSyncExternalStore solicita una referencia estable entre cambios.
  getSnapshot: () => snapshot,

  // subscribe entrega al observador una función para cancelar la suscripción.
  subscribe: (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },

  sumar: () => {
    // Se crea un objeto NUEVO. No mutamos snapshot.puntos directamente.
    snapshot = Object.freeze({ puntos: snapshot.puntos + 1 });
    listeners.forEach((listener) => listener()); // Notificar a los suscriptores.
  },

  reiniciar: () => {
    snapshot = Object.freeze({ puntos: 0 });
    listeners.forEach((listener) => listener());
  },
};
