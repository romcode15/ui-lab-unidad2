import { NavLink, Route, Routes } from 'react-router-dom';
import { useAppState } from './context/AppStateContext.jsx';
import identidad from './assets/identidad.svg';
import InicioPage from './pages/InicioPage.jsx';
import CicloPage from './pages/CicloPage.jsx';
import ComposicionPage from './pages/ComposicionPage.jsx';
import EstadoPage from './pages/EstadoPage.jsx';
import ComunicacionPage from './pages/ComunicacionPage.jsx';
import CalidadPage from './pages/CalidadPage.jsx';
import DesplieguePage from './pages/DesplieguePage.jsx';
import RetosPage from './pages/RetosPage.jsx';
import EstadisticasPage from './pages/EstadisticasPage.jsx';

const nav = [
  ['/', 'Inicio'],
  ['/ciclo', '01 · Ciclo de vida'],
  ['/composicion', '02 · Props y slots'],
  ['/estado', '03 · Estado'],
  ['/comunicacion', '04 · Comunicación'],
  ['/calidad', '05 · Calidad'],
  ['/despliegue', '06 · Despliegue'],
  ['/retos', '07 · Retos'],
  ['/estadisticas', '08 · Estadísticas'],
];

export default function App() {
  const { favoritos, actividadesCompletadas } = useAppState();

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Navegación principal">
        <div className="brand">
          <img className="brand-mark" src={identidad} alt="Logotipo" />
          <div>
            <strong>Laboratorio U2</strong>
            <small>Programación integrativa</small>
          </div>
        </div>

        <nav aria-label="Secciones">
          {nav.map(([ruta, etiqueta]) => (
            <NavLink
              key={ruta}
              end={ruta === '/'}
              to={ruta}
              className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
            >
              {etiqueta}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          Favoritos <strong>{favoritos.length}</strong>
          <div style={{ marginTop: '.6rem', borderTop: '1px solid #35506e', paddingTop: '.6rem' }}>
            Retos completados <strong style={{ float: 'right', color: '#67d4c0' }}>{actividadesCompletadas.length}</strong>
          </div>
        </div>
      </aside>

      <main id="contenido-principal">
        <header className="topbar">
          <span>React + Vite</span>
          <a href="https://react.dev" target="_blank" rel="noreferrer">Documentación React</a>
        </header>

        <Routes>
          <Route path="/" element={<InicioPage />} />
          <Route path="/ciclo" element={<CicloPage />} />
          <Route path="/composicion" element={<ComposicionPage />} />
          <Route path="/estado" element={<EstadoPage />} />
          <Route path="/comunicacion" element={<ComunicacionPage />} />
          <Route path="/calidad" element={<CalidadPage />} />
          <Route path="/despliegue" element={<DesplieguePage />} />
          <Route path="/despliegue/cliente/:nombre" element={<DesplieguePage />} />
          <Route path="/retos" element={<RetosPage />} />
          <Route path="/estadisticas" element={<EstadisticasPage />} />
          <Route
            path="*"
            element={
              <div className="page-content">
                <h1>Ruta no encontrada</h1>
                <NavLink to="/">Ir a Inicio</NavLink>
              </div>
            }
          />
        </Routes>
      </main>
    </div>
  );
}
