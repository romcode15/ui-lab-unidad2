import { Link } from 'react-router-dom';
import PageFrame from '../components/PageFrame.jsx';
import { tituloVisible } from '../lib/buildTools.js';

const temas = [
  { num: '01', titulo: 'Ciclo de vida', detalle: 'Montaje, render y desmontaje', ruta: '/ciclo' },
  { num: '02', titulo: 'Composición', detalle: 'Props, children y slot nativo', ruta: '/composicion' },
  { num: '03', titulo: 'Estado', detalle: 'Local y Context API', ruta: '/estado' },
  { num: '04', titulo: 'Comunicación', detalle: 'Lifting state, EventBus y Observer', ruta: '/comunicacion' },
  { num: '05', titulo: 'Calidad', detalle: 'Pruebas y accesibilidad', ruta: '/calidad' },
  { num: '06', titulo: 'Producción', detalle: 'Build, CI/CD y Docker', ruta: '/despliegue' },
  { num: '07', titulo: 'Retos', detalle: 'Seguimiento de actividades académicas', ruta: '/retos' },
  { num: '08', titulo: 'Estadísticas', detalle: 'Composición de componentes y gráfico CSS', ruta: '/estadisticas' },
];

export default function InicioPage() {
  const titulo = import.meta.env.VITE_PUBLIC_COURSE_NAME || 'Laboratorio Integrativo Unidad 2';

  return (
    <PageFrame titulo={tituloVisible(titulo)}>
      <div className="info-strip">
        <span><b>Framework</b> React 18</span>
        <span><b>Bundler</b> Vite 6</span>
        <span><b>Tests</b> Vitest + Testing Library</span>
        <span><b>Despliegue</b> Docker / Nginx</span>
      </div>

      <div className="topic-grid">
        {temas.map((tema) => (
          <Link className="topic-card" to={tema.ruta} key={tema.num}>
            <span className="topic-num">{tema.num}</span>
            <h2>{tema.titulo}</h2>
            <p>{tema.detalle}</p>
            <span className="topic-go">Explorar →</span>
          </Link>
        ))}
      </div>
    </PageFrame>
  );
}
