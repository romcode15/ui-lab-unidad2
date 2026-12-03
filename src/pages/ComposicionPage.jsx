import { useState } from 'react';
import PageFrame from '../components/PageFrame.jsx';
import DemoSection from '../components/DemoSection.jsx';
import TarjetaCurso from '../components/TarjetaCurso.jsx';

export default function ComposicionPage() {
  const [titulo, setTitulo] = useState('Arquitectura de interfaces');
  const [nivel, setNivel] = useState('Inicial');

  return (
    <PageFrame titulo="Props, children y slots">
      <DemoSection titulo="Props y children (React)">
        <div className="two-col">
          <div className="stack">
            <label htmlFor="titulo-prop">Prop: titulo</label>
            <input
              id="titulo-prop"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
            />
            <label htmlFor="nivel-prop">Prop: nivel</label>
            <select id="nivel-prop" value={nivel} onChange={(e) => setNivel(e.target.value)}>
              <option>Inicial</option>
              <option>Intermedio</option>
              <option>Avanzado</option>
            </select>
          </div>
          <TarjetaCurso titulo={titulo || 'Sin título'} nivel={nivel} categoria="Frontend">
            <p>Contenido anidado mediante <code>children</code>.</p>
            <button className="small" type="button">Acción de ejemplo</button>
          </TarjetaCurso>
        </div>
      </DemoSection>

      <DemoSection titulo="Slot nativo en Web Component">
        <demo-slots>
          <span slot="encabezado">Encabezado mediante slot nombrado</span>
          <p>Contenido en el slot predeterminado.</p>
        </demo-slots>
      </DemoSection>
    </PageFrame>
  );
}
