import { useState } from 'react';
import PageFrame from '../components/PageFrame.jsx';
import DemoSection from '../components/DemoSection.jsx';
import { useAppState } from '../context/AppStateContext.jsx';

const cursos = ['Web Components', 'React reutilizable', 'Pruebas UI'];

export default function EstadoPage() {
  const [clicsLocales, setClicsLocales] = useState(0);
  const { favoritos, alternarFavorito } = useAppState();

  return (
    <PageFrame titulo="Estado local y global">
      <DemoSection titulo="Estado local">
        <div className="stat">Clics locales: <strong>{clicsLocales}</strong></div>
        <button onClick={() => setClicsLocales((n) => n + 1)}>
          Incrementar contador local
        </button>
      </DemoSection>

      <DemoSection titulo="Estado global con Context API">
        <div className="item-list">
          {cursos.map((curso) => (
            <div className="item-row" key={curso}>
              <span>{curso}</span>
              <button
                className="secondary"
                aria-pressed={favoritos.includes(curso)}
                onClick={() => alternarFavorito(curso)}
              >
                {favoritos.includes(curso) ? 'Quitar favorito' : 'Marcar favorito'}
              </button>
            </div>
          ))}
        </div>
        <p className="hint">
          Favoritos: {favoritos.length ? favoritos.join(', ') : 'ninguno'}.
        </p>
      </DemoSection>
    </PageFrame>
  );
}
