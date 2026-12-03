let snapshot = Object.freeze({ puntos: 0 });
const listeners = new Set();

export const puntuacionStore = {
  getSnapshot: () => snapshot,

  subscribe: (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },

  sumar: () => {
    snapshot = Object.freeze({ puntos: snapshot.puntos + 1 });
    listeners.forEach((listener) => listener());
  },

  reiniciar: () => {
    snapshot = Object.freeze({ puntos: 0 });
    listeners.forEach((listener) => listener());
  },
};
