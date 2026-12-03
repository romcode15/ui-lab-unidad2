import { useCallback, useEffect, useRef, useState } from 'react';
import PageFrame from '../components/PageFrame.jsx';
import DemoSection from '../components/DemoSection.jsx';

function DemoCiclo({ registrar }) {
  const [contador, setContador] = useState(0);
  const ultimaCuenta = useRef(null);

  useEffect(() => {
    registrar('Montaje: efecto inicial ejecutado (useEffect con []).');
    return () => registrar('Desmontaje: limpieza del efecto (cleanup).');
  }, [registrar]);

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
      <button onClick={() => setContador((n) => n + 1)}>
        Actualizar estado (+1)
      </button>
    </div>
  );
}

export default function CicloPage() {
  const [visible, setVisible] = useState(true);
  const [instancia, setInstancia] = useState(0);
  const [eventos, setEventos] = useState([]);

  const registrar = useCallback((mensaje) => {
    setEventos((actuales) => [mensaje, ...actuales].slice(0, 12));
  }, []);

  return (
    <PageFrame titulo="Ciclo de vida del componente">
      <DemoSection titulo="Laboratorio del ciclo de vida">
        <div className="button-row">
          <button className="secondary" onClick={() => setVisible((v) => !v)}>
            {visible ? 'Desmontar componente' : 'Montar componente'}
          </button>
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

        {visible
          ? <DemoCiclo key={instancia} registrar={registrar} />
          : <p className="notice">Componente desmontado.</p>}

        <div className="console-panel" aria-live="polite">
          <strong>Bitácora de efectos</strong>
          <ol>
            {eventos.length
              ? eventos.map((evento, i) => <li key={`${i}-${evento}`}>{evento}</li>)
              : <li>Sin eventos.</li>}
          </ol>
        </div>
      </DemoSection>
    </PageFrame>
  );
}
