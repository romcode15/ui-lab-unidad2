// PATRÓN EMITTER / LISTENER (Unidad 2.2.3)
// Una parte publica notificaciones sin conocer qué componentes las escuchan.
// EventTarget pertenece a la plataforma web; no requiere una librería extra.
const bus = new EventTarget();

export function emitirNotificacion(texto) {
  // detail transporta la carga útil del CustomEvent al suscriptor.
  bus.dispatchEvent(new CustomEvent('notificacion', { detail: { texto } }));
}

export function escucharNotificaciones(callback) {
  // Adaptamos el evento completo a una función que recibe solo el texto.
  const handler = (event) => callback(event.detail.texto);
  bus.addEventListener('notificacion', handler);

  // IMPORTANTE: devolvemos una función de limpieza. Si no la llamamos
  // al desmontar la vista, el listener puede permanecer activo innecesariamente.
  return () => bus.removeEventListener('notificacion', handler);
}
