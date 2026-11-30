// VISTA 01 · CICLO DE VIDA Y RENDERING (Unidad 2.1.3)
// Experimento: modifica estado, desmonta el hijo y vuelve a montarlo.
// Observa los mensajes en pantalla y relaciónalos con los hooks de este archivo.
import { useCallback, useEffect, useRef, useState } from 'react';
import PageFrame from '../components/PageFrame.jsx';
import DemoSection from '../components/DemoSection.jsx';

// HIJO: tiene su propio estado. Al desmontarlo, se descarta ese estado.
function DemoCiclo({ registrar }) {
  const [contador, setContador] = useState(0);

  // useRef conserva un valor entre renders SIN solicitar otro render.
  // Aquí distingue el primer efecto asociado al contador de sus actualizaciones.
  const ultimaCuenta = useRef(null);

  // Dependencias []: este efecto se configura después del primer montaje.
  // El return define la LIMPIEZA que React ejecuta al desmontar el hijo.
  useEffect(() => {
    registrar('Montaje: efecto inicial ejecutado (useEffect con []).');
    return () => registrar('Desmontaje: limpieza del efecto (cleanup).');
  }, [registrar]);

  // Se ejecuta después del primer commit y tras cada cambio de contador.
  // Importante: render no es lo mismo que useEffect. Los efectos van después
  // de que React confirma los cambios correspondientes en el DOM.
  useEffect(() => {
    const tipo = ultimaCuenta.current === null ? 'primer commit' : 'actualización';
    registrar(`Efecto posterior a ${tipo}: contador = ${contador}.`);
    ultimaCuenta.current = contador;
  }, [contador, registrar]);

  return (
    <div className="stack">
      <div className="stat">
        Contador del componente: <strong>{contador}</strong>
      </div>
      {/* Forma funcional de setState: usa el valor anterior de manera segura. */}
      <button onClick={() => setContador((n) => n + 1)}>
        Actualizar estado (+1)
      </button>
      <p className="hint">
        Cambiar estado solicita un nuevo render; un efecto se ejecuta después de
        confirmar cambios en el DOM.
      </p>
    </div>
  );
}

// PADRE: controla si existe el componente hijo y muestra su historial de efectos.
export default function CicloPage() {
  const [visible, setVisible] = useState(true);
  const [instancia, setInstancia] = useState(0);
  const [eventos, setEventos] = useState([]);

  // useCallback mantiene la identidad de registrar entre renders.
  // Esto evita que los efectos dependientes de registrar vuelvan a ejecutarse
  // solo porque el padre produjo una función nueva.
  const registrar = useCallback((mensaje) => {
    setEventos((actuales) => [mensaje, ...actuales].slice(0, 12));
  }, []);

  return (
    <PageFrame
      etiqueta="2.1.3 · Ciclo de vida y rendering"
      titulo="El componente nace, cambia y se desmonta"
      resumen="Observa la diferencia entre render inicial, actualización y limpieza de efectos."
      explicacion="En React funcional, useState solicita renders y useEffect sincroniza con sistemas externos después del commit. El efecto con dependencias vacías gestiona montaje/desmontaje; el efecto dependiente de contador observa sus cambios."
    >
      <DemoSection
        numero="1"
        titulo="Laboratorio del ciclo de vida"
        objetivo="Haz clic en actualizar; oculta y muestra; crea una nueva instancia; compara la bitácora."
        archivos="src/pages/CicloPage.jsx"
      >
        <div className="button-row">
          {/* Alternar visible desmonta o vuelve a montar DemoCiclo. */}
          <button className="secondary" onClick={() => setVisible((v) => !v)}>
            {visible ? 'Desmontar componente' : 'Montar componente'}
          </button>

          {/* Cambiar key obliga a React a reemplazar la instancia existente.
              Prueba: el contador interno vuelve a 0 y aparecen efectos nuevos. */}
          <button
            className="secondary"
            onClick={() => { setVisible(true); setInstancia((i) => i + 1); }}
          >
            Crear nueva instancia (key)
          </button>
          <button className="ghost" onClick={() => setEventos([])}>
            Limpiar bitácora
          </button>
        </div>

        {/* Render condicional: cuando visible es false, el hijo no existe. */}
        {visible
          ? <DemoCiclo key={instancia} registrar={registrar} />
          : <p className="notice">Componente desmontado. La limpieza queda en la bitácora.</p>}

        {/* aria-live informa de cambios de estado a tecnologías de asistencia. */}
        <div className="console-panel" aria-live="polite">
          <strong>Bitácora de efectos</strong>
          <ol>
            {eventos.length
              ? eventos.map((evento, i) => <li key={`${i}-${evento}`}>{evento}</li>)
              : <li>Aún no hay eventos.</li>}
          </ol>
        </div>
      </DemoSection>

      <div className="explain-grid">
        <div>
          <h3>Render vs. efecto</h3>
          <p>El render calcula JSX. React confirma cambios al DOM; posteriormente ejecuta los efectos. No equivalen a un evento de clic.</p>
        </div>
        <div>
          <h3>Strict Mode</h3>
          <p>Esta demo no lo activa para simplificar la observación. Con StrictMode, React puede repetir efectos en desarrollo intencionalmente.</p>
        </div>
      </div>
    </PageFrame>
  );
}
