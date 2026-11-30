// VISTA 02 · PROPS, CHILDREN Y SLOTS (Unidad 2.2.1)
// OBJETIVO: verificar una analogía de composición en React y Web Components.
// Cambia título/nivel, inspecciona TarjetaCurso y abre #shadow-root en DevTools.
import { useState } from 'react';
import PageFrame from '../components/PageFrame.jsx';
import DemoSection from '../components/DemoSection.jsx';
import TarjetaCurso from '../components/TarjetaCurso.jsx';

export default function ComposicionPage() {
  // Estos estados pertenecen al padre y se entregan al componente hijo vía props.
  const [titulo, setTitulo] = useState('Arquitectura de interfaces');
  const [nivel, setNivel] = useState('Inicial');

  return (
    <PageFrame
      etiqueta="2.2.1 · Props, inputs, slots, children"
      titulo="Una pieza, muchas composiciones"
      resumen="Distingue datos recibidos desde el padre (props) del contenido anidado (children) y de slots nativos."
      explicacion="En React, los valores pasan como props y el JSX anidado llega como children. En Angular se usan inputs; en Vue se utilizan props y slots; en Web Components los slots se distribuyen mediante Shadow DOM. Son conceptos relacionados, no sintaxis intercambiables."
    >
      <DemoSection
        numero="2"
        titulo="Props y children (React)"
        objetivo="Modifica el texto y el nivel; observa cómo cambia un mismo componente reutilizable."
        archivos="src/pages/ComposicionPage.jsx + src/components/TarjetaCurso.jsx"
      >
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

          {/* Props titulo, nivel, categoria: datos del padre hacia el hijo.
              children: el párrafo y botón anidados serán renderizados en el hijo. */}
          <TarjetaCurso titulo={titulo || 'Sin título'} nivel={nivel} categoria="Frontend">
            <p>Este párrafo está anidado y llega mediante <code>children</code>.</p>
            <button className="small" type="button">Acción de ejemplo</button>
          </TarjetaCurso>
        </div>
      </DemoSection>

      <DemoSection
        numero="3"
        titulo="Slot real en un Web Component"
        objetivo="Observa la distribución del contenido del light DOM al Shadow DOM; inspecciona el elemento desde DevTools."
        archivos="src/components/demoSlots.js + src/main.jsx"
      >
        {/* Esta etiqueta se registra en src/components/demoSlots.js.
            slot="encabezado" coincide con el slot nombrado del Shadow DOM;
            el párrafo sin atributo slot utiliza el slot predeterminado. */}
        <demo-slots>
          <span slot="encabezado">Encabezado mediante slot nombrado</span>
          <p>Este contenido entra en el slot predeterminado.</p>
        </demo-slots>
        <pre className="code-block">{`<demo-slots>
  <span slot="encabezado">Título</span>
  <p>Contenido sin nombre de slot</p>
</demo-slots>`}</pre>
        <p className="hint">
          En DevTools abre el nodo <code>demo-slots → #shadow-root</code> y localiza
          dos etiquetas <code>&lt;slot&gt;</code>.
        </p>
      </DemoSection>
    </PageFrame>
  );
}
