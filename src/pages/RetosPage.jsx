import { useEffect, useState, useSyncExternalStore } from 'react';
import PageFrame from '../components/PageFrame.jsx';
import DemoSection from '../components/DemoSection.jsx';
import ListaActividades from '../components/ListaActividades.jsx';
import ResumenActividades from '../components/ResumenActividades.jsx';
import { useAppState } from '../context/AppStateContext.jsx';
import { escucharActividadesCompletadas } from '../lib/eventBus.js';
import { puntuacionStore } from '../lib/observableStore.js';

const ACTIVIDADES_BASE = [
  {
    id: 'act-01',
    titulo: 'Implementar componentes reutilizables',
    descripcion: 'Crea al menos tres componentes con responsabilidad única, props tipadas y children para contenido variable.',
    dificultad: 'Media',
  },
  {
    id: 'act-02',
    titulo: 'Gestión de estado global con Context API',
    descripcion: 'Extiende AppStateContext para compartir el conjunto de actividades completadas entre la vista de retos y el menú.',
    dificultad: 'Difícil',
  },
  {
    id: 'act-03',
    titulo: 'Comunicación con EventBus y observable',
    descripcion: 'Al completar una actividad, emite un evento por el EventBus y suma +1 en el store observable, solo una vez por transición.',
    dificultad: 'Difícil',
  },
  {
    id: 'act-04',
    titulo: 'Pruebas con Testing Library',
    descripcion: 'Escribe dos pruebas: una de renderizado por props/children y otra de interacción (completar o filtrar).',
    dificultad: 'Media',
  },
  {
    id: 'act-05',
    titulo: 'Despliegue con Docker y CI/CD',
    descripcion: 'Sube el proyecto a GitHub, confirma que el pipeline de Actions pasa en verde y verifica la SPA en localhost:8080.',
    dificultad: 'Fácil',
  },
];

const FILTROS = ['Todas', 'Pendientes', 'Completadas'];

export default function RetosPage() {
  const [filtro, setFiltro] = useState('Todas');
  const [busqueda, setBusqueda] = useState('');
  const [ultimaNotificacion, setUltimaNotificacion] = useState('');
  const { actividadesCompletadas, completarActividad } = useAppState();
  const { puntos } = useSyncExternalStore(puntuacionStore.subscribe, puntuacionStore.getSnapshot);

  useEffect(() => {
    return escucharActividadesCompletadas((id) => {
      const actividad = ACTIVIDADES_BASE.find((a) => a.id === id);
      setUltimaNotificacion(`✓ Actividad completada: "${actividad?.titulo ?? id}"`);
    });
  }, []);

  const handleCompletar = (id) => {
    completarActividad(id);
  };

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

  return (
    <PageFrame titulo="Seguimiento de actividades académicas">
      <DemoSection titulo="Filtro y búsqueda">
        <div className="stack">
          <label htmlFor="busqueda-actividades">Buscar actividad</label>
          <input
            id="busqueda-actividades"
            type="search"
            placeholder="Filtrar por título o descripción…"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>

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

        <ResumenActividades
          total={actividadesFiltradas.length}
          completadas={numCompletadas}
          pendientes={numPendientes}
        />
        <p className="stat" role="status">Puntuación observada: <strong>{puntos}</strong></p>
      </DemoSection>

      <DemoSection titulo="Actividades">
        <ListaActividades
          actividades={actividadesFiltradas}
          actividadesCompletadas={actividadesCompletadas}
          onCompletar={handleCompletar}
        />
      </DemoSection>

      <DemoSection titulo="Notificaciones">
        <div className="console-panel" aria-live="polite" aria-label="Última notificación recibida">
          <strong>Último evento:</strong>
          <p style={{ margin: '.5rem 0 0', fontFamily: 'monospace', fontSize: '.88rem' }}>
            {ultimaNotificacion || 'Sin notificaciones.'}
          </p>
        </div>
      </DemoSection>
    </PageFrame>
  );
}
