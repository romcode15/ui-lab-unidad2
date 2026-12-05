const bus = new EventTarget();

export function emitirNotificacion(texto) {
  bus.dispatchEvent(new CustomEvent('notificacion', { detail: { texto } }));
}

export function escucharNotificaciones(callback) {
  const handler = (event) => callback(event.detail.texto);
  bus.addEventListener('notificacion', handler);
  return () => bus.removeEventListener('notificacion', handler);
}

// Canal específico para que la notificación y la puntuación reaccionen
// al mismo evento, sin mezclarlo con las notificaciones de la demo original.
export function emitirActividadCompletada(id) {
  bus.dispatchEvent(new CustomEvent('actividad-completada', { detail: { id } }));
}

export function escucharActividadesCompletadas(callback) {
  const handler = (event) => callback(event.detail.id);
  bus.addEventListener('actividad-completada', handler);
  return () => bus.removeEventListener('actividad-completada', handler);
}
