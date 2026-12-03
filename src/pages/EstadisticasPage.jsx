// VISTA 08 · ESTADÍSTICAS (Reto de profundización)
// Compone componentes existentes (ResumenActividades, PageFrame, DemoSection)
// y agrega un gráfico de barras construido con CSS puro, sin librerías externas.
// Ruta: /estadisticas — registrada en src/App.jsx.

import { useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import PageFrame from '../components/PageFrame.jsx';
import DemoSection from '../components/DemoSection.jsx';
import ResumenActividades from '../components/ResumenActividades.jsx';
import { useAppState } from '../context/AppStateContext.jsx';
import { puntuacionStore } from '../lib/observableStore.js';

// Total de actividades definidas en RetosPage (constante compartida por referencia).
const TOTAL_ACTIVIDADES = 5;

// Barra individual del gráfico CSS.
// pct: porcentaje 0-100; color: clase CSS; label: etiqueta accesible.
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
  // ── Estado global ─────────────────────────────────────────────────────────
  const { actividadesCompletadas } = useAppState();

  // ── Observable store (puntuación) ────────────────────────────────────────
  const { puntos } = useSyncExternalStore(
    puntuacionStore.subscribe,
    puntuacionStore.getSnapshot
  );

  // ── Cálculos derivados ────────────────────────────────────────────────────
  const completadas = actividadesCompletadas.length;
  const pendientes = TOTAL_ACTIVIDADES - completadas;
  const porcentaje = Math.round((completadas / TOTAL_ACTIVIDADES) * 100);
  const pctPendientes = 100 - porcentaje;

  return (
    <PageFrame
      etiqueta="Reto de profundización · Lab 2"
      titulo="Estadísticas de avance"
      resumen="Composición de componentes existentes para visualizar el progreso en las actividades del laboratorio."
      explicacion="Esta vista reutiliza ResumenActividades del módulo de Retos y el observable store de Comunicación. El gráfico se construye con CSS puro: las barras son div con width calculado en porcentaje, sin ninguna librería de visualización."
    >
      {/* ── Sección 1: Resumen numérico (componente reutilizado) ────────── */}
      <DemoSection
        numero="E1"
        titulo="Resumen numérico"
        objetivo="ResumenActividades reutilizado aquí sin modificaciones — recibe los mismos props que en /retos."
        archivos="src/components/ResumenActividades.jsx · src/context/AppStateContext.jsx"
      >
        <ResumenActividades
          total={TOTAL_ACTIVIDADES}
          completadas={completadas}
          pendientes={pendientes}
        />

        <div className="stat" style={{ marginTop: '1rem' }}>
          Porcentaje de avance:{' '}
          <strong style={{ fontSize: '1.5rem', color: porcentaje === 100 ? '#065f46' : '#245db4' }}>
            {porcentaje}%
          </strong>
        </div>

        {porcentaje === 100 && (
          <p className="notice" style={{ marginTop: '.75rem' }}>
            🎉 ¡Todas las actividades completadas!
          </p>
        )}
      </DemoSection>

      {/* ── Sección 2: Gráfico de barras CSS ──────────────────────────── */}
      <DemoSection
        numero="E2"
        titulo="Gráfico de progreso (CSS puro)"
        objetivo="Las barras se construyen con div cuyo width se calcula en porcentaje. Sin librerías externas."
        archivos="src/pages/EstadisticasPage.jsx · src/styles.css"
      >
        <div className="grafico" role="group" aria-label="Gráfico de progreso de actividades">
          <BarraGrafico
            pct={porcentaje}
            color="ok"
            label="Completadas"
            valor={`${completadas} / ${TOTAL_ACTIVIDADES}`}
          />
          <BarraGrafico
            pct={pctPendientes}
            color="pend"
            label="Pendientes"
            valor={`${pendientes} / ${TOTAL_ACTIVIDADES}`}
          />
          <BarraGrafico
            pct={porcentaje}
            color="avance"
            label="Avance total"
            valor={`${porcentaje}%`}
          />
        </div>

        <p className="hint" style={{ marginTop: '.75rem' }}>
          Completa actividades en{' '}
          <Link to="/retos">07 · Retos</Link>{' '}
          y regresa aquí para ver el gráfico actualizado.
        </p>
      </DemoSection>

      {/* ── Sección 3: Puntuación del observable store ─────────────────── */}
      <DemoSection
        numero="E3"
        titulo="Puntuación del observable store"
        objetivo="El mismo store que usa 04 · Comunicación, consumido aquí con useSyncExternalStore."
        archivos="src/lib/observableStore.js · src/pages/EstadisticasPage.jsx"
      >
        <div className="stat">
          Puntos acumulados:{' '}
          <strong style={{ fontSize: '1.5rem', color: '#245db4' }}>{puntos}</strong>
        </div>
        <p className="hint" style={{ marginTop: '.5rem' }}>
          Cada actividad completada por primera vez suma +1. Recargar la página
          reinicia el store (sin persistencia).
        </p>
      </DemoSection>
    </PageFrame>
  );
}
