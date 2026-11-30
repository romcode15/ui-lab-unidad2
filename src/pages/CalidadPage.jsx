// VISTA 05 · CALIDAD (Unidad 2.1.4 y 2.2.4)
// Esta página reúne ejemplos para comprobar ACCESIBILIDAD y PRUEBAS.
// Aquí se explica; la ejecución de los tests ocurre con npm test en terminal.
import PageFrame from '../components/PageFrame.jsx';
import DemoSection from '../components/DemoSection.jsx';

export default function CalidadPage() {
  return (
    <PageFrame
      etiqueta="2.1.4 + 2.2.4 · Accesibilidad y pruebas"
      titulo="Calidad que se puede comprobar"
      resumen="El proyecto incorpora nombres descriptivos, controles etiquetados, estados ARIA y pruebas unitarias automatizadas."
      explicacion="Una prueba unitaria comprueba un comportamiento en aislamiento razonable; Testing Library favorece la interacción como la haría una persona. La accesibilidad incluye semántica HTML, nombres accesibles, teclado y mensajes de estado."
    >
      <DemoSection
        numero="9"
        titulo="Accesibilidad comprobable"
        objetivo="Navega solo con Tab, comprueba etiquetas y aria-pressed de los botones de favorito en la vista Estado."
        archivos="src/App.jsx + src/pages/EstadoPage.jsx + src/styles.css"
      >
        {/* La lista es un recordatorio. Los ejemplos reales de ARIA están
            implementados en App, DemoSection, EstadoPage y las bitácoras. */}
        <div className="two-col">
          <div className="mini-card">
            <h3>Buenas prácticas</h3>
            <ul>
              <li><code>label htmlFor</code> + <code>input id</code></li>
              <li><code>aria-pressed</code> en botón alternable</li>
              <li><code>aria-live</code> en bitácoras</li>
              <li>Foco visible en teclado</li>
            </ul>
          </div>
          <div className="mini-card">
            <h3>Qué evitar</h3>
            <ul>
              <li>Botones simulados con div</li>
              <li>Inputs sin nombre accesible</li>
              <li>Contraste insuficiente</li>
              <li>Estado indicado solo con color</li>
            </ul>
          </div>
        </div>
      </DemoSection>

      <DemoSection
        numero="10"
        titulo="Pruebas automatizadas con Vitest"
        objetivo="Ejecuta las pruebas desde la terminal y abre los archivos para comprender arrange, act y assert."
        archivos="src/test/*.test.jsx + src/test/setup.js + vite.config.js"
      >
        {/* pre representa comandos, no ejecuta pruebas desde el navegador.
            Consulta src/test para observar preparación, acción y comprobación. */}
        <pre className="code-block">{`npm test
npm run test:watch
npm run build`}</pre>
        <p className="hint">
          El paquete ya contiene pruebas de props/children, lifting state y
          Context API. Añade una prueba para tu componente nuevo.
        </p>
      </DemoSection>
    </PageFrame>
  );
}
