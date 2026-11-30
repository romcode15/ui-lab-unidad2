// COMPONENTE REUTILIZABLE: tarjeta de actividad académica (Actividad A)
// Responsabilidad: presentar los datos de UNA actividad y exponer la acción
// de completarla. No gestiona ningún estado propio; todo llega por props.
//
// Props:
//   actividad  — objeto { id, titulo, descripcion, dificultad }
//   completada — boolean; determina el estilo y el estado del botón
//   onCompletar — callback que el padre ejecuta al pulsar "Marcar completada"
//   children   — contenido adicional insertado por el padre (slot libre)

const COLORES_DIFICULTAD = {
  Fácil: { badge: 'badge-facil', label: 'Fácil' },
  Media: { badge: 'badge-media', label: 'Media' },
  Difícil: { badge: 'badge-dificil', label: 'Difícil' },
};

export default function ActividadCard({ actividad, completada, onCompletar, children }) {
  const { titulo, descripcion, dificultad } = actividad;
  const config = COLORES_DIFICULTAD[dificultad] ?? { badge: 'badge-media', label: dificultad };

  return (
    // aria-label describe la tarjeta para lectores de pantalla.
    <article
      className={`actividad-card${completada ? ' actividad-card--completada' : ''}`}
      aria-label={`Actividad: ${titulo}`}
    >
      <div className="actividad-card__header">
        <span className={`badge ${config.badge}`}>{config.label}</span>
        {completada && (
          <span className="badge badge-completada" aria-label="Actividad completada">
            ✓ Completada
          </span>
        )}
      </div>

      <h3 className="actividad-card__titulo">{titulo}</h3>
      <p className="actividad-card__desc">{descripcion}</p>

      {/* children: contenido adicional que el padre puede inyectar */}
      {children && <div className="actividad-card__extra">{children}</div>}

      <div className="actividad-card__footer">
        {/* aria-pressed comunica a tecnologías asistivas si el botón
            alternable está activo, igual que en EstadoPage. */}
        <button
          className={completada ? 'secondary small' : 'small'}
          aria-pressed={completada}
          onClick={onCompletar}
          disabled={completada}
        >
          {completada ? '✓ Completada' : 'Marcar completada'}
        </button>
      </div>
    </article>
  );
}
