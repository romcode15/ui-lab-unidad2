// VISTA DE INICIO · MAPA DE APRENDIZAJE
// En esta página se muestra la organización Component-Driven Development:
// componentes pequeños reutilizados por páginas y organizados mediante rutas.
import { Link } from 'react-router-dom';
import PageFrame from '../components/PageFrame.jsx';
import { tituloVisible } from '../lib/buildTools.js';

// En lugar de repetir seis tarjetas manualmente, describimos los temas como datos.
// Añadir una entrada aquí crea una nueva tarjeta, pero NO una ruta automáticamente.
const temas = [
  { num: '01', titulo: 'Ciclo de vida', detalle: 'Montaje, render y desmontaje', ruta: '/ciclo' },
  { num: '02', titulo: 'Composición', detalle: 'Props, children y slot real', ruta: '/composicion' },
  { num: '03', titulo: 'Estado', detalle: 'Local, Context API y favoritos', ruta: '/estado' },
  { num: '04', titulo: 'Comunicación', detalle: 'Lifting, emisor y observer', ruta: '/comunicacion' },
  { num: '05', titulo: 'Calidad', detalle: 'Pruebas, naming y accesibilidad', ruta: '/calidad' },
  { num: '06', titulo: 'Producción', detalle: 'Routing, build, CI/CD y Docker', ruta: '/despliegue' },
];

export default function InicioPage() {
  // Las variables VITE_* son públicas y se incorporan al código frontend.
  // "tituloVisible" SÍ está importada: sirve para el experimento tree shaking.
  const titulo = import.meta.env.VITE_PUBLIC_COURSE_NAME || 'Laboratorio Integrativo Unidad 2';

  return (
    <PageFrame
      etiqueta="Panorama · Unidad curricular 2"
      titulo={tituloVisible(titulo)}
      resumen="Aprende explorando una SPA real: observa el comportamiento, cambia valores y lee el archivo responsable."
      explicacion="Component-Driven Development: construimos componentes pequeños con responsabilidades claras, los probamos individualmente y después los componemos en vistas reutilizables."
    >
      <div className="info-strip">
        <span><b>Framework</b> React</span>
        <span><b>Bundler</b> Vite</span>
        <span><b>Tests</b> Vitest + Testing Library</span>
        <span><b>Despliegue</b> Docker/Nginx</span>
      </div>

      {/* map transforma cada dato del arreglo en un componente Link navegable.
          La key permite identificar cada elemento al actualizar una lista. */}
      <div className="topic-grid">
        {temas.map((tema) => (
          <Link className="topic-card" to={tema.ruta} key={tema.num}>
            <span className="topic-num">{tema.num}</span>
            <h2>{tema.titulo}</h2>
            <p>{tema.detalle}</p>
            <span className="topic-go">Explorar módulo →</span>
          </Link>
        ))}
      </div>

      <section className="demo-section">
        <h2>Árbol de componentes</h2>
        {/* La estructura se presenta como texto; NO genera el árbol real. */}
        <pre className="code-block">{`AppStateProvider (estado global)
└─ App (layout y navegación)
   ├─ Sidebar (menú)
   └─ Routes (enrutamiento SPA)
      ├─ CicloPage → DemoCiclo
      ├─ ComposicionPage → TarjetaCurso + demo-slots
      ├─ EstadoPage → useState + useContext
      ├─ ComunicacionPage → Editor + EventBus + Observer
      └─ CalidadPage / DesplieguePage`}</pre>
        <p className="source-note">
          Inspecciona <code>src/main.jsx</code>, <code>src/App.jsx</code> y
          <code> src/components/</code>.
        </p>
      </section>
    </PageFrame>
  );
}
