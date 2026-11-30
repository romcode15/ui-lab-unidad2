// VISTA 07 · SEGUIMIENTO DE ACTIVIDADES ACADÉMICAS
// Aplica: estado local, Context global, lifting state, EventBus y observable.
// Ruta: /retos  — registrada en src/App.jsx.

import { useEffect, useState } from 'react';
import PageFrame from '../components/PageFrame.jsx';
import DemoSection from '../components/DemoSection.jsx';
import ListaActividades from '../components/ListaActividades.jsx';
import ResumenActividades from '../components/ResumenActividades.jsx';
import { useAppState } from '../context/AppStateContext.jsx';
import { emitirNotificacion, escucharNotificaciones } from '../lib/eventBus.js';
import { puntuacionStore } from '../lib/observableStore.js';

// ---------------------------------------------------------------------------
// Datos base: arreglo estático con id estable, titulo, descripcion, dificultad.
// La completitud NO vive aquí; se gestiona en AppStateContext para ser global.
// ---------------------------------------------------------------------------
const ACTIVIDADES_BASE = [
  {
    id: 'act-01',
    titulo: 'Implementar componentes reutilizables',
    descripcion:
      'Crea al menos tres componentes con responsabilidad única, props tipadas y children para contenido variable.',
    dificultad: 'Media',
  },
  {
    id: 'act-02',
    titulo: 'Gestión de estado global con Context API',
    descripcion:
      'Extiende AppStateContext para compartir el conjunto de actividades completadas entre la vista de retos y el menú.',
    dificultad: 'Difícil',
  },
  {
    id: 'act-03',
    titulo: 'Comunicación con EventBus y observable',
    descripcion:
      'Al completar una actividad, emite un evento por el EventBus y suma +1 en el store observable, solo una vez por transición.',
    dificultad: 'Difícil',
  },
  {
    id: 'act-04',
    titulo: 'Pruebas con Testing Library',
    descripcion:
      'Escribe dos pruebas: una de renderizado por props/children y otra de interacción (completar o filtrar).',
    dificultad: 'Media',
  },
  {
    id: 'act-05',
    titulo: 'Despliegue con Docker y CI/CD',
    descripcion:
      'Sube el proyecto a GitHub, confirma que el pipeline de Actions pasa en verde y verifica la SPA en localhost:8080.',
    dificultad: 'Fácil',
  },
];

// Opciones del filtro de estado
const FILTROS = ['Todas', 'Pendientes', 'Completadas'];

// ---------------------------------------------------------------------------
// RetosPage
// ---------------------------------------------------------------------------
export default function RetosPage() {
  // ── Estado local ──────────────────────────────────────────────────────────
  // filtro y busqueda son locales: solo interesan a esta vista.
  const [filtro, setFiltro] = useState('Todas');
  const [busqueda, setBusqueda] = useState('');

  // Última notificación recibida por el EventBus.
  const [ultimaNotificacion, setUltimaNotificacion] = useState('');

  // ── Estado global (Context) ───────────────────────────────────────────────
  const { actividadesCompletadas, completarActividad } = useAppState();

  // ── Listener del EventBus ─────────────────────────────────────────────────
  // Se registra una sola vez al montar; se cancela al desmontar.
  useEffect(() => {
    return escucharNotificaciones((texto) => {
      setUltimaNotificacion(texto);
    });
  }, []);

  // ── Handler: completar una actividad ─────────────────────────────────────
  const handleCompletar = (id) => {
    // completarActividad retorna true solo si la transición fue real.
    const esNueva = completarActividad(id);
    if (!esNueva) return; // Evitar eventos y sumas duplicadas.

    const actividad = ACTIVIDADES_BASE.find((a) => a.id === id);
    // Emitir evento por el EventBus (listeners activos lo reciben).
    emitirNotificacion(`✓ Actividad completada: "${actividad?.titulo}"`);
    // Sumar +1 al store observable (suscriptores como ComunicacionPage reaccionan).
    puntuacionStore.sumar();
  };

  // ── Derivaciones (lifting state) ─────────────────────────────────────────
  // filtroActivo y actividadesFiltradas se calculan a partir del estado local
  // y del estado global; ambos ResumenActividades y ListaActividades los usan.
  const actividadesFiltradas = ACTIVIDADES_BASE.filter((act) => {
    const coincideBusqueda =
      busqueda.trim() === '' ||
      act.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
      act.descripcion.toLowerCase().includes(busqueda.toLowerCase());

    const coincideFiltro =
      filtro === 'Todas' ||
      (filtro === 'Completadas' && actividadesCompletadas.includes(act.id)) ||
      (filtro === 'Pendientes' && !actividadesCompletadas.includes(act.id));

    return coincideBusqueda && coincideFiltro;
  });

  const numCompletadas = actividadesFiltradas.filter((a) =>
    actividadesCompletadas.includes(a.id)
  ).length;
  const numPendientes = actividadesFiltradas.length - numCompletadas;

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <PageFrame
      etiqueta="Actividad práctica · Lab 2"
      titulo="Seguimiento de actividades académicas"
      resumen="Gestiona las actividades del laboratorio: filtra, completa y observa cómo se comunican los componentes."
      explicacion="Esta vista aplica de forma integrada los conceptos vistos en las secciones anteriores: estado local, Context API, lifting state, EventBus y observable store. Cada capa de comunicación tiene una responsabilidad distinta."
    >
      {/* ── Sección A: Filtro y búsqueda (estado local) ───────────────────── */}
      <DemoSection
        numero="A"
        titulo="Filtro y búsqueda de actividades"
        objetivo="El filtro y el resumen reaccionan al mismo estado mantenido en RetosPage (lifting state)."
        archivos="src/pages/RetosPage.jsx · src/components/ResumenActividades.jsx"
      >
        <div className="stack">
          {/* Campo de búsqueda con label accesible */}
          <label htmlFor="busqueda-actividades">Buscar actividad</label>
          <input
            id="busqueda-actividades"
            type="search"
            placeholder="Escribe para filtrar por título o descripción…"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>

        {/* Filtro por estado: botones con aria-pressed (accesibilidad) */}
        <div className="button-row" role="group" aria-label="Filtrar por estado">
          {FILTROS.map((opcion) => (
            <button
              key={opcion}
              className={filtro === opcion ? 'small' : 'secondary small'}
              aria-pressed={filtro === opcion}
              onClick={() => setFiltro(opcion)}
            >
              {opcion}
            </button>
          ))}
        </div>

        {/* ResumenActividades recibe los valores derivados del padre (lifting state).
            Reacciona al mismo filtro que ListaActividades sin acoplarse entre sí. */}
        <ResumenActividades
          total={actividadesFiltradas.length}
          completadas={numCompletadas}
          pendientes={numPendientes}
        />
      </DemoSection>

      {/* ── Sección B: Lista de actividades ──────────────────────────────── */}
      <DemoSection
        numero="B"
        titulo="Actividades académicas"
        objetivo="Marca cada actividad como completada. Observa cómo cambian el resumen, el menú y la notificación."
        archivos="src/components/ListaActividades.jsx · src/components/ActividadCard.jsx"
      >
        <ListaActividades
          actividades={actividadesFiltradas}
          actividadesCompletadas={actividadesCompletadas}
          onCompletar={handleCompletar}
        />
      </DemoSection>

      {/* ── Sección C: Notificaciones del EventBus ────────────────────────── */}
      <DemoSection
        numero="C"
        titulo="Notificación del EventBus"
        objetivo="Cuando una actividad se completa por primera vez, el emitter publica un evento que este listener recibe."
        archivos="src/lib/eventBus.js · src/pages/RetosPage.jsx"
      >
        <div className="console-panel" aria-live="polite" aria-label="Última notificación recibida">
          <strong>Último evento recibido:</strong>
          <p style={{ margin: '.5rem 0 0', fontFamily: 'monospace', fontSize: '.88rem' }}>
            {ultimaNotificacion || 'Sin notificaciones todavía. Completa una actividad.'}
          </p>
        </div>
        <p className="hint" style={{ marginTop: '.75rem' }}>
          El EventBus solo entrega el evento a listeners montados en este momento.
          Navega a <strong>04 · Comunicación</strong> para ver el observable de puntuación
          actualizado allí también.
        </p>
      </DemoSection>
    </PageFrame>
  );
}
