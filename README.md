# Laboratorio Unidad 2 — Componentes Web con React

SPA educativa construida con **React + Vite** que demuestra conceptos de desarrollo basado en componentes e incluye una vista funcional de seguimiento de actividades académicas.

## Vistas

| Ruta | Vista | Concepto |
|---|---|---|
| `/` | Inicio | Presentación y árbol de componentes |
| `/ciclo` | Ciclo de vida | `useState`, `useEffect`, montaje y desmontaje |
| `/composicion` | Props y slots | props, children, Web Components slots |
| `/estado` | Estado | Estado local vs. Context API |
| `/comunicacion` | Comunicación | Lifting state, EventBus, observable store |
| `/calidad` | Testing y ARIA | Pruebas con Testing Library, accesibilidad |
| `/despliegue` | Build y Docker | Vite build, variables de entorno, CI/CD, Nginx |
| `/retos` | Seguimiento de actividades | Integración de todos los conceptos |
| `/estadisticas` | Estadísticas | Composición de componentes + gráfico CSS |

## Estructura del proyecto

```
src/
├── components/
│   ├── ActividadCard.jsx       # Tarjeta reutilizable con props, children y aria-pressed
│   ├── DemoSection.jsx         # Contenedor estándar de cada experimento
│   ├── EditorCompartido.jsx    # Demostración de lifting state
│   ├── ListaActividades.jsx    # Itera y renderiza las tarjetas filtradas
│   ├── PageFrame.jsx           # Encabezado uniforme de cada vista
│   ├── ResumenActividades.jsx  # Contadores derivados (total/completadas/pendientes)
│   └── TarjetaCurso.jsx        # Tarjeta de curso con props y children
├── context/
│   └── AppStateContext.jsx     # Estado global: favoritos y actividades completadas
├── lib/
│   ├── buildTools.js           # Utilidad para tree shaking
│   ├── eventBus.js             # Patrón emitter/listener con EventTarget
│   └── observableStore.js      # Patrón observer con useSyncExternalStore
├── pages/
│   ├── CalidadPage.jsx
│   ├── CicloPage.jsx
│   ├── ComposicionPage.jsx
│   ├── ComunicacionPage.jsx
│   ├── DesplieguePage.jsx
│   ├── EstadisticasPage.jsx    # Reto: gráfico CSS + store observable
│   ├── EstadoPage.jsx
│   ├── InicioPage.jsx
│   └── RetosPage.jsx           # Vista principal de seguimiento de actividades
└── test/
    ├── ActividadCard.test.jsx  # Renderizado por props/children + estados del botón
    ├── Contexto.test.jsx       # Context API compartido
    ├── EditorCompartido.test.jsx
    ├── ObservableStore.test.jsx # Anti-duplicado del observable store
    ├── RetosPage.test.jsx      # Completar actividad + filtro Pendientes
    ├── TarjetaCurso.test.jsx
    └── setup.js
```

## Comandos

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Ejecutar pruebas (10 tests)
npm test

# Build de producción
npm run build
```

## Docker

```bash
# Construir imagen y levantar contenedor en localhost:8080
docker compose up --build -d

# Ver estado del contenedor
docker compose ps

# Detener
docker compose down
```

## CI/CD

El pipeline de GitHub Actions en `.github/workflows/ci.yml` ejecuta automáticamente en cada push a `main`:

1. Instalar dependencias (`npm ci`)
2. Ejecutar pruebas (`npm test`)
3. Generar build de producción (`npm run build`)
4. Validar imagen Docker (`docker build`)

## Stack

- **React 18** + **React Router 6**
- **Vite 6**
- **Vitest** + **Testing Library**
- **Nginx** (producción via Docker)
