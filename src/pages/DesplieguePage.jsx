import { Link, useParams } from 'react-router-dom';
import PageFrame from '../components/PageFrame.jsx';
import DemoSection from '../components/DemoSection.jsx';

function RutaCliente() {
  const { nombre } = useParams();
  if (!nombre) return <p className="notice">Elige un cliente para activar la ruta dinámica.</p>;
  return (
    <p className="notice">
      Ruta dinámica en el cliente: <strong>/despliegue/cliente/{nombre}</strong>
    </p>
  );
}

export default function DesplieguePage() {
  const modo = import.meta.env.MODE;
  const titulo = import.meta.env.VITE_PUBLIC_COURSE_NAME || 'Sin VITE_PUBLIC_COURSE_NAME';

  return (
    <PageFrame titulo="Build, CI/CD y despliegue con Docker">
      <DemoSection titulo="Rutas del cliente y fallback del servidor">
        <div className="button-row">
          <Link className="button-link" to="/despliegue/cliente/equipo-a">
            Abrir /cliente/equipo-a
          </Link>
          <Link className="button-link secondary-link" to="/despliegue/cliente/equipo-b">
            Abrir /cliente/equipo-b
          </Link>
        </div>
        <RutaCliente />
      </DemoSection>

      <DemoSection titulo="Variables de entorno">
        <p className="stat">Modo: <strong>{modo}</strong></p>
        <p>Variable pública: <strong>{titulo}</strong></p>
        <p className="notice">
          Las variables <code>VITE_*</code> se exponen en el bundle del cliente.
          No almacenes secretos en ellas.
        </p>
      </DemoSection>

      <DemoSection titulo="Build y Docker">
        <pre className="code-block">{`npm test
npm run build
docker compose up --build -d
docker compose ps
docker compose down`}</pre>
        <div className="flow-line">Código → pruebas CI → build → imagen Docker → Nginx</div>
      </DemoSection>
    </PageFrame>
  );
}
