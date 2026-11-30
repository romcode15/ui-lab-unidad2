// VISTA 06 · BUILD, ROUTING, VARIABLES Y CI/CD (Unidad 2.3)
// El proceso se explica aquí; las instrucciones ejecutables también están en
// Dockerfile, compose.yaml, nginx.conf y .github/workflows/ci.yml.
import { Link, useParams } from 'react-router-dom';
import PageFrame from '../components/PageFrame.jsx';
import DemoSection from '../components/DemoSection.jsx';

function RutaCliente() {
  // :nombre se definió como parámetro dinámico en src/App.jsx.
  const { nombre } = useParams();
  if (!nombre) return <p className="notice">Elige un cliente para activar la ruta dinámica.</p>;
  return (
    <p className="notice">
      Ruta dinámica interpretada en el CLIENTE: <strong>/despliegue/cliente/{nombre}</strong>
    </p>
  );
}

export default function DesplieguePage() {
  // Vite sustituye estos valores al servir/compilar la aplicación.
  // No es seguro poner contraseñas, tokens o secretos en variables VITE_*:
  // terminan en código JavaScript que recibe el navegador del usuario.
  const modo = import.meta.env.MODE;
  const titulo = import.meta.env.VITE_PUBLIC_COURSE_NAME || 'Sin VITE_PUBLIC_COURSE_NAME';

  return (
    <PageFrame
      etiqueta="2.3 · Build, optimización y despliegue"
      titulo="Del JSX al contenedor local"
      resumen="El build transforma módulos y optimiza archivos estáticos; Nginx los publica. GitHub Actions comprueba antes del despliegue."
      explicacion="Vite crea una carpeta dist con bundles minificados y elimina exports no utilizados cuando el bundler puede demostrarlo (tree shaking). El navegador maneja las rutas de la SPA; el servidor debe devolver index.html para rutas directas. GitHub Actions hospedado en la nube no puede actualizar por sí solo el localhost de tu PC."
    >
      <DemoSection
        numero="11"
        titulo="Rutas del cliente y fallback del servidor"
        objetivo="Abre una ruta dinámica y recarga con F5. Repite tras publicar en Nginx/Docker."
        archivos="src/App.jsx + nginx.conf"
      >
        {/* Link actualiza la URL SPA sin realizar una navegación HTML completa. */}
        <div className="button-row">
          <Link className="button-link" to="/despliegue/cliente/equipo-a">
            Abrir /cliente/equipo-a
          </Link>
          <Link className="button-link secondary-link" to="/despliegue/cliente/equipo-b">
            Abrir /cliente/equipo-b
          </Link>
        </div>
        <RutaCliente />
        <p className="hint">
          El router muestra la URL sin solicitar otra página HTML. En recarga
          directa, Nginx usa <code>try_files ... /index.html</code>.
        </p>
      </DemoSection>

      <DemoSection
        numero="12"
        titulo="Variables y secretos"
        objetivo="Copia .env.example a .env y cambia el nombre público del curso. Reinicia npm run dev; no uses claves privadas en variables VITE_."
        archivos=".env.example + src/pages/InicioPage.jsx"
      >
        <p className="stat">Modo actual: <strong>{modo}</strong></p>
        <p>Variable pública: <strong>{titulo}</strong></p>
        <p className="notice">
          Una variable <code>VITE_*</code> se incluye en el frontend; no almacenes
          secretos aquí. Los secretos reales se gestionan en el backend o en el
          proveedor de CI, nunca en el JS enviado al navegador.
        </p>
      </DemoSection>

      <DemoSection
        numero="13"
        titulo="Build, CI y CD local"
        objetivo="Compila, ejecuta pruebas y levanta el servicio. Publica el repositorio para observar el workflow de CI."
        archivos="Dockerfile + compose.yaml + nginx.conf + .github/workflows/ci.yml"
      >
        {/* Es un tutorial en pantalla; los comandos se ejecutan en una terminal.
            CI valida el proyecto. El CD local automático necesita un runner
            propio instalado en el equipo que ejecutará Docker. */}
        <pre className="code-block">{`npm test
npm run build
# Inspeccionar dist/ y comparar assets minificados.
docker compose up --build -d
# Abrir http://localhost:8080
docker compose ps
docker compose down`}</pre>
        <div className="flow-line">Código → pruebas CI → build → imagen Docker → Nginx local</div>
        <p className="hint">
          En CD automático, configura un runner propio Linux etiquetado
          <code> lab-docker</code> y la variable de repositorio
          <code> DEPLOY_LOCAL=true</code>. Sin ello, CI será automática y el
          despliegue local será manual.
        </p>
      </DemoSection>
    </PageFrame>
  );
}
