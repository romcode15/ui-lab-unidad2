const bus = new EventTarget();

export function emitirNotificacion(texto) {
  bus.dispatchEvent(new CustomEvent('notificacion', { detail: { texto } }));
}

export function escucharNotificaciones(callback) {
  const handler = (event) => callback(event.detail.texto);
  bus.addEventListener('notificacion', handler);
  return () => bus.removeEventListener('notificacion', handler);
}
