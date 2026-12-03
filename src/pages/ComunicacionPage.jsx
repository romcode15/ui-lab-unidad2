import { useEffect, useState, useSyncExternalStore } from 'react';
import PageFrame from '../components/PageFrame.jsx';
import DemoSection from '../components/DemoSection.jsx';
import EditorCompartido from '../components/EditorCompartido.jsx';
import { emitirNotificacion, escucharNotificaciones } from '../lib/eventBus.js';
import { puntuacionStore } from '../lib/observableStore.js';

function ObservadorPuntuacion() {
  const snapshot = useSyncExternalStore(
    puntuacionStore.subscribe,
    puntuacionStore.getSnapshot
  );
  return <p className="stat">Puntuación observada: <strong>{snapshot.puntos}</strong></p>;
}

export default function ComunicacionPage() {
  const [mensaje, setMensaje] = useState('Se completó una actividad');
  const [recibidos, setRecibidos] = useState([]);

  useEffect(() => escucharNotificaciones((texto) => {
    setRecibidos((xs) => [texto, ...xs].slice(0, 5));
  }), []);

  return (
    <PageFrame titulo="Patrones de comunicación entre componentes">
      <DemoSection titulo="Lifting state">
        <EditorCompartido />
      </DemoSection>

      <DemoSection titulo="Emitter y listeners">
        <div className="stack">
          <label htmlFor="mensaje-evento">Contenido del evento</label>
          <input
            id="mensaje-evento"
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
          />
          <button onClick={() => emitirNotificacion(mensaje)} disabled={!mensaje.trim()}>
            Emitir evento
          </button>
        </div>
        <div className="console-panel" aria-live="polite">
          <strong>Suscriptor activo</strong>
          <ul>
            {recibidos.length
              ? recibidos.map((txt, i) => <li key={`${i}-${txt}`}>{txt}</li>)
              : <li>Sin eventos todavía.</li>}
          </ul>
        </div>
      </DemoSection>

      <DemoSection titulo="Observer y store externo">
        <ObservadorPuntuacion />
        <div className="button-row">
          <button onClick={puntuacionStore.sumar}>Notificar +1</button>
          <button className="ghost" onClick={puntuacionStore.reiniciar}>Reiniciar</button>
        </div>
      </DemoSection>
    </PageFrame>
  );
}
