import { useState } from 'react';

function VistaTexto({ titulo, texto }) {
  return (
    <div className="mini-card">
      <strong>{titulo}</strong>
      <p>{texto || 'Sin texto'}</p>
    </div>
  );
}

export default function EditorCompartido() {
  const [mensaje, setMensaje] = useState('Interfaces modulares');

  return (
    <div className="stack">
      <label htmlFor="mensaje-compartido">Texto que comparten dos componentes</label>
      <input
        id="mensaje-compartido"
        value={mensaje}
        onChange={(e) => setMensaje(e.target.value)}
      />
      <div className="two-col">
        <VistaTexto titulo="Vista A" texto={mensaje} />
        <VistaTexto titulo="Vista B" texto={mensaje} />
      </div>
    </div>
  );
}
