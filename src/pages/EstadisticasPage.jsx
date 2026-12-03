import { useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import PageFrame from '../components/PageFrame.jsx';
import DemoSection from '../components/DemoSection.jsx';
import ResumenActividades from '../components/ResumenActividades.jsx';
import { useAppState } from '../context/AppStateContext.jsx';
import { puntuacionStore } from '../lib/observableStore.js';

const TOTAL_ACTIVIDADES = 5;

function BarraGrafico({ pct, color, label, valor }) {
  return (
    <div className="grafico-fila" role="img" aria-label={`${label}: ${valor}`}>
      <span className="grafico-etiqueta">{label}</span>
      <div className="grafico-pista" aria-hidden="true">
        <div
          className={`grafico-barra grafico-barra--${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="grafico-valor">{valor}</span>
    </div>
  );
}

export default function EstadisticasPage() {
  const { actividadesCompletadas } = useAppState();
  const { puntos } = useSyncExternalStore(
    puntuacionStore.subscribe,
    puntuacionStore.getSnapshot
  );

  const completadas = actividadesCompletadas.length;
  const pendientes = TOTAL_ACTIVIDADES - completadas;
  const porcentaje = Math.round((completadas / TOTAL_ACTIVIDADES) * 100);

  return (
    <PageFrame titulo="Estadísticas de avance">
      <DemoSection titulo="Resumen">
        <ResumenActividades
          total={TOTAL_ACTIVIDADES}
          completadas={completadas}
          pendientes={pendientes}
        />
        <div className="stat" style={{ marginTop: '1rem' }}>
          Avance: <strong style={{ fontSize: '1.5rem', color: porcentaje === 100 ? '#065f46' : '#245db4' }}>
            {porcentaje}%
          </strong>
        </div>
        {porcentaje === 100 && (
          <p className="notice" style={{ marginTop: '.75rem' }}>
            🎉 ¡Todas las actividades completadas!
          </p>
        )}
      </DemoSection>

      <DemoSection titulo="Progreso">
        <div className="grafico" role="group" aria-label="Gráfico de progreso">
          <BarraGrafico pct={porcentaje} color="ok" label="Completadas" valor={`${completadas} / ${TOTAL_ACTIVIDADES}`} />
          <BarraGrafico pct={100 - porcentaje} color="pend" label="Pendientes" valor={`${pendientes} / ${TOTAL_ACTIVIDADES}`} />
          <BarraGrafico pct={porcentaje} color="avance" label="Avance" valor={`${porcentaje}%`} />
        </div>
        <p className="hint" style={{ marginTop: '.75rem' }}>
          Completa actividades en <Link to="/retos">Retos</Link> para actualizar el gráfico.
        </p>
      </DemoSection>

      <DemoSection titulo="Puntuación">
        <div className="stat">
          Puntos acumulados: <strong style={{ fontSize: '1.5rem', color: '#245db4' }}>{puntos}</strong>
        </div>
      </DemoSection>
    </PageFrame>
  );
}
