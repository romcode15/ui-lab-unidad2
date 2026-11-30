// EXPERIMENTO LIFTING STATE (elevar estado al ancestro común)
// La entrada y ambas vistas utilizan UN solo valor: mensaje.
import { useState } from 'react';

export default function EditorCompartido() {
  // El estado vive en el padre, no en VistaTexto. Esto evita desincronización.
  const [mensaje, setMensaje] = useState('Interfaces modulares');

  return (
    <div className="stack">
      <label htmlFor="mensaje-compartido">Texto que comparten dos componentes</label>
      {/* Entrada controlada: value viene del estado; onChange lo actualiza. */}
      <input
        id="mensaje-compartido"
        value={mensaje}
        onChange={(e) => setMensaje(e.target.value)}
      />
      <div className="two-col">
        {/* Ambos hijos reciben la MISMA prop, así siempre reflejan el cambio. */}
        <VistaTexto titulo="Vista A" texto={mensaje} />
        <VistaTexto titulo="Vista B" texto={mensaje} />
      </div>
    </div>
  );
}

// Hijo de presentación: no necesita useState porque los datos llegan por props.
function VistaTexto({ titulo, texto }) {
  return (
    <div className="mini-card">
      <strong>{titulo}</strong>
      <p>{texto || 'Sin texto'}</p>
    </div>
  );
}
