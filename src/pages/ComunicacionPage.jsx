// VISTA 04 · COMUNICACIÓN ENTRE COMPONENTES (Unidad 2.2.3)
// Contrasta tres estrategias: estado elevado, publicación de eventos y observer.
// Para entenderlas, sigue las referencias a EditorCompartido y src/lib/.
import { useEffect, useState, useSyncExternalStore } from 'react';
import PageFrame from '../components/PageFrame.jsx';
import DemoSection from '../components/DemoSection.jsx';
import EditorCompartido from '../components/EditorCompartido.jsx';
import { emitirNotificacion, escucharNotificaciones } from '../lib/eventBus.js';
import { puntuacionStore } from '../lib/observableStore.js';

// Un componente React consume el snapshot de un store que está FUERA de React.
// useSyncExternalStore escucha cambios mediante subscribe y obtiene getSnapshot.
function ObservadorPuntuacion() {
  const snapshot = useSyncExternalStore(
    puntuacionStore.subscribe,
    puntuacionStore.getSnapshot
  );
  return <p className="stat">Puntuación observada: <strong>{snapshot.puntos}</strong></p>;
}

export default function ComunicacionPage() {
  // Estos estados son locales y NO constituyen por sí solos el EventBus.
  const [mensaje, setMensaje] = useState('Se completó una actividad');
  const [recibidos, setRecibidos] = useState([]);

  // Suscribirse una vez al abrir la vista. La función que devuelve
  // escucharNotificaciones cancela la suscripción al desmontar la página.
  // Evita acumular oyentes al entrar y salir repetidamente de esta ruta.
  useEffect(() => escucharNotificaciones((texto) => {
    setRecibidos((xs) => [texto, ...xs].slice(0, 5));
  }), []);

  return (
    <PageFrame
      etiqueta="2.2.3 · Patrones de comunicación"
      titulo="Tres maneras de coordinar componentes"
      resumen="Compara lifting state, eventos entre partes desacopladas y el patrón observer."
      explicacion="Lifting state centraliza un valor compartido en el ancestro común. Un emisor publica eventos a listeners activos; un observable conserva un snapshot y notifica cambios a sus suscriptores. Usa el patrón más simple que resuelva el problema."
    >
      <DemoSection
        numero="6"
        titulo="Lifting state (ancestro común)"
        objetivo="Edita una vez y observa dos hijos sincronizados."
        archivos="src/components/EditorCompartido.jsx"
      >
        {/* El valor compartido vive dentro de EditorCompartido. */}
        <EditorCompartido />
      </DemoSection>

      <DemoSection
        numero="7"
        titulo="Emitter y listeners"
        objetivo="Envía mensajes y comprueba la lista de eventos recibidos por el suscriptor."
        archivos="src/lib/eventBus.js + src/pages/ComunicacionPage.jsx"
      >
        <div className="stack">
          <label htmlFor="mensaje-evento">Contenido del evento</label>
          <input
            id="mensaje-evento"
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
          />
          {/* Al emitir, el bus avisará a los listeners actualmente registrados. */}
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

      <DemoSection
        numero="8"
        titulo="Observer y store externo"
        objetivo="Modifica el store; el componente suscrito reacciona sin recibir props del botón."
        archivos="src/lib/observableStore.js + src/pages/ComunicacionPage.jsx"
      >
        <ObservadorPuntuacion />
        <div className="button-row">
          {/* Estos botones modifican el store. El observador consulta el
              snapshot actualizado cuando el store notifica a sus suscriptores. */}
          <button onClick={puntuacionStore.sumar}>Notificar +1</button>
          <button className="ghost" onClick={puntuacionStore.reiniciar}>Reiniciar</button>
        </div>
      </DemoSection>
    </PageFrame>
  );
}
