import PageFrame from '../components/PageFrame.jsx';
import DemoSection from '../components/DemoSection.jsx';

export default function CalidadPage() {
  return (
    <PageFrame titulo="Accesibilidad y pruebas automatizadas">
      <DemoSection titulo="Accesibilidad">
        <div className="two-col">
          <div className="mini-card">
            <h3>Buenas prácticas</h3>
            <ul>
              <li><code>label htmlFor</code> + <code>input id</code></li>
              <li><code>aria-pressed</code> en botón alternable</li>
              <li><code>aria-live</code> en zonas de estado dinámico</li>
              <li>Foco visible con teclado</li>
            </ul>
          </div>
          <div className="mini-card">
            <h3>Qué evitar</h3>
            <ul>
              <li>Botones simulados con <code>div</code></li>
              <li>Inputs sin nombre accesible</li>
              <li>Contraste insuficiente</li>
              <li>Estado indicado solo con color</li>
            </ul>
          </div>
        </div>
      </DemoSection>

      <DemoSection titulo="Pruebas con Vitest y Testing Library">
        <pre className="code-block">{`npm test
npm run test:watch
npm run build`}</pre>
      </DemoSection>
    </PageFrame>
  );
}
