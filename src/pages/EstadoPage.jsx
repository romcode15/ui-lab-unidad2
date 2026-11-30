// VISTA 03 · ESTADO LOCAL VS. GLOBAL (Unidad 2.2.2)
// Prueba A: incrementa el contador, navega fuera y regresa: debe reiniciarse.
// Prueba B: marca un favorito; el contador lateral lo sigue mostrando al navegar.
import { useState } from 'react';
import PageFrame from '../components/PageFrame.jsx';
import DemoSection from '../components/DemoSection.jsx';
import { useAppState } from '../context/AppStateContext.jsx';

// Datos para iterar con .map: cada elemento renderizado requiere una key estable.
const cursos = ['Web Components', 'React reutilizable', 'Pruebas UI'];

export default function EstadoPage() {
  // ESTADO LOCAL: vive solo mientras está montada esta vista.
  const [clicsLocales, setClicsLocales] = useState(0);

  // ESTADO GLOBAL: viene del proveedor definido fuera del router de vistas.
  const { favoritos, alternarFavorito } = useAppState();

  return (
    <PageFrame
      etiqueta="2.2.2 · Estado local y global"
      titulo="¿Quién debe ser dueño del estado?"
      resumen="Un useState local pertenece a esta vista; Context API comparte favoritos con el menú y otras vistas."
      explicacion="El estado local se usa cuando un dato solo interesa a un componente. El estado compartido puede elevarse a un ancestro y distribuirse mediante Context; Context no es almacenamiento permanente ni sustituye automáticamente un store sofisticado."
    >
      <DemoSection
        numero="4"
        titulo="Estado local"
        objetivo="Aumenta el contador; navega a otra vista y vuelve; comprueba si se conserva."
        archivos="src/pages/EstadoPage.jsx"
      >
        <div className="stat">Clics locales: <strong>{clicsLocales}</strong></div>
        <button onClick={() => setClicsLocales((n) => n + 1)}>
          Incrementar contador local
        </button>
      </DemoSection>

      <DemoSection
        numero="5"
        titulo="Estado global con Context API"
        objetivo="Marca un favorito y verifica el contador del menú lateral. Cambia de ruta y regresa."
        archivos="src/context/AppStateContext.jsx + src/App.jsx"
      >
        <div className="item-list">
          {cursos.map((curso) => (
            <div className="item-row" key={curso}>
              <span>{curso}</span>
              {/* aria-pressed comunica a lectores de pantalla si el botón
                  alternable está activado; no depende solo de su color. */}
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
          Favoritos actuales: {favoritos.length ? favoritos.join(', ') : 'ninguno'}.
          Una recarga total reinicia este ejemplo (sin persistencia).
        </p>
      </DemoSection>
    </PageFrame>
  );
}
