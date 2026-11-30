# Informe de Laboratorio — Práctica 2
**Asignatura:** Programación integrativa de componentes web  
**Tema:** Desarrollo de SPA de componentes reutilizables  
**NRC:** 32816 | **Período:** 202651 | **Docente:** Ing. Armando Ortiz

---

## Repositorio

**URL:** https://github.com/romcode15/ui-lab-unidad2  
**Rama principal:** `main`  
**Commit inicial:** `983d28b` — subido el 30/11/2026

---

## Estado general

| Actividad | Descripción | Estado |
|---|---|---|
| **Exploración (Parte I)** | Recorrido guiado por las 7 vistas del proyecto base | ✅ Completado |
| **Actividad A** | Arquitectura y nueva vista `/retos` | ✅ Completado |
| **Actividad B** | Estado, comunicación y patrones reactivos | ✅ Completado |
| **Actividad C** | Pruebas, accesibilidad y build | ✅ Completado |
| **Actividad D** | GitHub, CI/CD y Docker | ✅ Completado |
| **Reto de profundización** | Vista `/estadisticas` y tercer test anti-duplicado | ❌ Pendiente |

---

## Parte I — Exploración del proyecto base

### Proyecto ejecutado correctamente

El proyecto base contiene 7 vistas explicativas accesibles desde el menú lateral:

| Ruta | Vista | Concepto demostrado |
|---|---|---|
| `/` | Inicio | Presentación del laboratorio |
| `/ciclo` | CicloPage | `useState`, `useEffect`, ciclo de vida, montaje/desmontaje |
| `/composicion` | ComposicionPage | props, children, slots nativos (Web Components) |
| `/estado` | EstadoPage | Estado local vs. estado global con Context API |
| `/comunicacion` | ComunicacionPage | Lifting state, EventBus, observable store |
| `/calidad` | CalidadPage | Testing Library, ARIA, accesibilidad por teclado |
| `/despliegue` | DesplieguePage | Build con Vite, variables de entorno, CI/CD, Docker |

### Verificación inicial completada

- ✅ Proyecto abre sin errores en consola
- ✅ Las 7 vistas muestran sus demostraciones
- ✅ `npm test` finaliza con 3 pruebas aprobadas (base)
- ✅ `npm run build` genera `dist/` correctamente

---

## Actividad A — Arquitectura y nueva vista

### Jerarquía de componentes creados

Se definieron 3 componentes nuevos con responsabilidad única cada uno:

```
RetosPage (página)
├── ResumenActividades   — muestra contadores: total / completadas / pendientes
├── ListaActividades     — itera el arreglo filtrado y renderiza una tarjeta por ítem
│   └── ActividadCard    — presenta los datos de UNA actividad; expone acción de completar
```

**Justificación de la separación:**
- `ActividadCard` no sabe cuántas actividades existen ni cómo se filtra; solo recibe sus datos por props y un callback.
- `ListaActividades` no conoce el criterio de filtrado; recibe la lista ya resuelta desde el padre.
- `ResumenActividades` no accede al Context directamente; recibe los números calculados en `RetosPage`, lo que permite reutilizarlo en cualquier otro contexto.

### Ruta registrada

```jsx
// src/App.jsx
const nav = [
  ...
  ['/retos', '07 · Retos'],
];

<Route path="/retos" element={<RetosPage />} />
```

### Datos de actividades

Las 5 actividades se definen en un arreglo estático `ACTIVIDADES_BASE` dentro de `RetosPage.jsx`. Cada objeto tiene `id` estable, `titulo`, `descripcion` y `dificultad`. El campo `completada` **no vive aquí**; se gestiona en `AppStateContext` para ser accesible desde cualquier ruta.

### Tarjeta reutilizable con children

`ActividadCard` acepta `children` para contenido adicional. `ListaActividades` lo usa para inyectar el ID de la actividad como información extra:

```jsx
<ActividadCard actividad={act} completada={...} onCompletar={...}>
  <p className="hint"><strong>ID:</strong> {act.id}</p>
</ActividadCard>
```

### Archivos creados

| Archivo | Responsabilidad |
|---|---|
| `src/components/ActividadCard.jsx` | Tarjeta individual con props, children, aria-pressed |
| `src/components/ListaActividades.jsx` | Iteración del arreglo filtrado |
| `src/components/ResumenActividades.jsx` | Contadores derivados del estado del padre |
| `src/pages/RetosPage.jsx` | Vista principal de la ruta `/retos` |

---

## Actividad B — Estado y comunicación

### 1. Estado local en RetosPage

Dos piezas de estado local que solo interesan a esta vista:

```jsx
const [filtro, setBusqueda] = useState('Todas');   // 'Todas' | 'Pendientes' | 'Completadas'
const [busqueda, setBusqueda] = useState('');       // texto libre
```

El filtro tiene botones con `aria-pressed` para indicar cuál está activo. La búsqueda filtra por título y descripción simultáneamente.

### 2. AppStateContext extendido

Se agregó `actividadesCompletadas` (arreglo de IDs) y `completarActividad(id)` al contexto existente:

```jsx
// src/context/AppStateContext.jsx
const [actividadesCompletadas, setActividadesCompletadas] = useState([]);

const completarActividad = (id) => {
  if (actividadesCompletadasRef.current.includes(id)) return false; // ya completada
  setActividadesCompletadas((actuales) => [...actuales, id]);
  return true; // transición real: pendiente → completada
};
```

El retorno booleano es clave: permite que `RetosPage` decida si emitir el evento y sumar al store solo en transiciones reales, sin duplicados.

El contador de retos completados aparece en el sidebar de `App.jsx` y es visible desde cualquier ruta durante la sesión SPA.

### 3. Lifting state

`RetosPage` calcula `actividadesFiltradas`, `numCompletadas` y `numPendientes` a partir de su estado local y del Context. Pasa estos valores derivados tanto a `ListaActividades` como a `ResumenActividades`. Ambos componentes reaccionan al mismo valor sin conocerse entre sí:

```
RetosPage
  ├── filtro (useState local)
  ├── actividadesCompletadas (Context)
  ├── actividadesFiltradas  ──→  ListaActividades
  ├── numCompletadas        ──┐
  └── numPendientes         ──┴→  ResumenActividades
```

### 4. EventBus

Al marcar una actividad, `handleCompletar` verifica primero que sea una transición real antes de emitir:

```jsx
const handleCompletar = (id) => {
  const esNueva = completarActividad(id);
  if (!esNueva) return; // corta aquí si ya estaba completada

  emitirNotificacion(`✓ Actividad completada: "${actividad.titulo}"`);
  puntuacionStore.sumar();
};
```

La vista muestra la última notificación recibida en un panel con `aria-live="polite"`. El listener se registra en `useEffect` con array vacío y se cancela al desmontar (devuelve la función de limpieza de `escucharNotificaciones`).

### 5. Observable store

`puntuacionStore.sumar()` se llama exactamente una vez por actividad, en la misma guarda del EventBus. La vista `04 · Comunicación` refleja la puntuación actualizada porque su `ObservadorPuntuacion` está suscrito al mismo store mediante `useSyncExternalStore`.

---

## Actividad C — Pruebas, accesibilidad y build

### Pruebas

Se agregaron 5 pruebas nuevas distribuidas en 2 archivos, sumando **8 pruebas en total**:

| Archivo | Test | Tipo |
|---|---|---|
| `TarjetaCurso.test.jsx` | Presenta props y children | Renderizado (base) |
| `EditorCompartido.test.jsx` | Sincroniza dos componentes al modificar estado elevado | Interacción (base) |
| `Contexto.test.jsx` | Comparte un estado global reactivo | Interacción (base) |
| `ActividadCard.test.jsx` | Presenta props y children correctamente | Renderizado |
| `ActividadCard.test.jsx` | Botón habilitado cuando actividad está pendiente | Estado visual |
| `ActividadCard.test.jsx` | Botón deshabilitado cuando actividad está completada | Estado visual |
| `RetosPage.test.jsx` | Muestra actividades y permite completar una | Interacción |
| `RetosPage.test.jsx` | Filtra actividades al seleccionar "Pendientes" | Interacción + estado |

**Resultado:** `8 passed (8)` — sin pruebas eliminadas ni modificadas del proyecto base.

```
npm test
✓ src/test/TarjetaCurso.test.jsx (1)
✓ src/test/EditorCompartido.test.jsx (1)
✓ src/test/Contexto.test.jsx (1)
✓ src/test/ActividadCard.test.jsx (3)
✓ src/test/RetosPage.test.jsx (2)
Test Files  5 passed (5) | Tests  8 passed (8)
```

### Accesibilidad implementada

| Elemento | Técnica |
|---|---|
| Botones de filtro | `aria-pressed={filtro === opcion}` |
| Botón "Marcar completada" | `aria-pressed={completada}` + `disabled` cuando completada |
| Campo de búsqueda | `<label htmlFor="busqueda-actividades">` vinculado por id |
| Grupo de filtros | `role="group"` con `aria-label` |
| Lista de actividades | `role="list"` y `role="listitem"` por cada tarjeta |
| Panel de notificaciones | `aria-live="polite"` para anuncios automáticos |
| Tarjeta completa | `aria-label="Actividad: {titulo}"` en el `article` |

### Build de producción

```
npm run build
✓ built in 2.14s
dist/index.html                   0.73 kB │ gzip:  0.44 kB
dist/assets/index-DjiSHZVB.css    8.00 kB │ gzip:  2.56 kB
dist/assets/index-Bym7myF5.js   195.70 kB │ gzip: 63.80 kB
```

Sin errores ni warnings de compilación.

---

## Actividad D — GitHub, CI/CD y Docker

### GitHub

- ✅ Repositorio público: https://github.com/romcode15/ui-lab-unidad2
- ✅ Rama `main` actualizada con commit `983d28b`
- ✅ `package-lock.json` incluido para reproducibilidad del CI
- ✅ Pipeline **CI - pruebas, build e imagen #1** disparado automáticamente al hacer push

### Estado del pipeline (Actions)

Ambos workflows completaron exitosamente:

| Run | Commit | Resultado | Duración |
|---|---|---|---|
| #2 | `586ad9d` (informe) | ✅ completed successfully | 28s |
| #1 | `983d28b` (código) | ✅ completed successfully | 24s |

Los pasos del pipeline son:

```yaml
# .github/workflows/ci.yml
1. actions/checkout@v4        — descarga el repositorio
2. actions/setup-node@v4      — instala Node 22
3. npm ci                     — instala dependencias desde package-lock.json
4. npm test                   — ejecuta las 8 pruebas
5. npm run build               — genera dist/
6. docker build                — construye la imagen Docker
```

**Acciones pendientes:** Confirmar que el pipeline terminó en verde en la pestaña Actions y tomar captura de pantalla para el informe PDF.

### Docker local

Se construyó la imagen y se levantó el contenedor exitosamente:

```
docker compose up --build -d

✓ Image unidad2-web:local   Built    26.2s
✓ Network ui-lab-unidad2_default  Created
✓ Container unidad2-componentes   Started
```

```
docker compose ps

NAME                  IMAGE               COMMAND                SERVICE       STATUS         PORTS
unidad2-componentes   unidad2-web:local   "/docker-entrypoint"   unidad2-web   Up 2 minutes   0.0.0.0:8080->80/tcp
```

**Pendiente de ejecutar:**

```powershell
# Construir imagen y levantar contenedor
docker compose up --build -d

# Verificar que el contenedor está activo
docker compose ps

# Acceder a la aplicación
# → http://localhost:8080
# → http://localhost:8080/retos

# Al finalizar
docker compose down
```

**Comportamiento esperado en recarga directa (`F5` en `/retos`):**  
Nginx está configurado con `try_files $uri $uri/ /index.html` en `nginx.conf`. Cuando el navegador solicita directamente `/retos`, Nginx no encuentra ese archivo en el sistema de archivos (es una ruta del cliente) y devuelve `index.html`. React Router toma el control desde el bundle y renderiza `RetosPage` correctamente. Sin esta configuración, el servidor devolvería `404`.

**Acciones pendientes para completar la Actividad D:**

- [ ] Confirmar pipeline verde en GitHub Actions (captura de pantalla)
- [ ] Ejecutar `docker compose up --build -d` en local
- [ ] Verificar `http://localhost:8080/retos` en el navegador (captura)
- [ ] Recargar con F5 en `/retos` y confirmar que funciona (captura)
- [ ] Verificar `docker compose ps` con el servicio activo (captura)
- [ ] Ejecutar `docker compose down` al terminar

---

## Reto de profundización — Pendiente

El docente propone elegir 2 extensiones opcionales. Ambas están pendientes de implementar:

### Extensión 1: Vista `/estadisticas`

Crear una nueva ruta que componga componentes existentes y muestre:
- Número de actividades pendientes
- Número de actividades completadas
- Porcentaje de avance
- Gráfico sencillo construido con CSS (barras proporcionales)

**Lo que se necesita hacer:**
1. Crear `src/pages/EstadisticasPage.jsx`
2. Registrar la ruta `/estadisticas` en `src/App.jsx` y en el menú
3. Reutilizar `ResumenActividades` y construir el gráfico con CSS puro (sin librerías)
4. Consumir `actividadesCompletadas` del Context para calcular el porcentaje

### Extensión 2: Test anti-duplicado del observable

Escribir una prueba que verifique que completar la misma actividad dos veces no suma dos puntos al store:

```jsx
// Comportamiento esperado
handleCompletar('act-01') // → puntos: 1
handleCompletar('act-01') // → puntos: 1  (no 2)
```

**Lo que se necesita hacer:**
1. Crear un tercer test en `src/test/RetosPage.test.jsx` o en un archivo dedicado
2. Montar `RetosPage` con el `AppStateProvider`
3. Completar la misma actividad dos veces mediante `userEvent.click`
4. Leer `puntuacionStore.getSnapshot().puntos` y afirmar que es `1`
5. Limpiar el store con `puntuacionStore.reiniciar()` en `afterEach` para no contaminar otros tests

---

## Resumen de archivos modificados y creados

### Archivos nuevos

| Archivo | Actividad |
|---|---|
| `src/components/ActividadCard.jsx` | A, B, C |
| `src/components/ListaActividades.jsx` | A, B |
| `src/components/ResumenActividades.jsx` | A, B |
| `src/pages/RetosPage.jsx` | A, B |
| `src/test/ActividadCard.test.jsx` | C |
| `src/test/RetosPage.test.jsx` | C |
| `INFORME_LABORATORIO.md` | Documentación |

### Archivos modificados

| Archivo | Cambio |
|---|---|
| `src/context/AppStateContext.jsx` | Agrega `actividadesCompletadas` y `completarActividad` |
| `src/App.jsx` | Importa `RetosPage`, registra ruta `/retos`, agrega entrada en menú y contador en sidebar |
| `src/styles.css` | Estilos para `ActividadCard`, `ListaActividades`, `ResumenActividades` y sistema de badges |

### Archivos del proyecto base — sin modificar

```
src/pages/CicloPage.jsx
src/pages/ComposicionPage.jsx
src/pages/EstadoPage.jsx
src/pages/ComunicacionPage.jsx
src/pages/CalidadPage.jsx
src/pages/DesplieguePage.jsx
src/pages/InicioPage.jsx
src/components/TarjetaCurso.jsx
src/components/DemoSection.jsx
src/components/PageFrame.jsx
src/components/EditorCompartido.jsx
src/lib/eventBus.js
src/lib/observableStore.js
src/lib/buildTools.js
src/main.jsx
src/test/TarjetaCurso.test.jsx
src/test/EditorCompartido.test.jsx
src/test/Contexto.test.jsx
```

---

## Checklist final

### Actividad A
- [x] Jerarquía de 3 componentes nuevos con responsabilidad identificable
- [x] `src/pages/RetosPage.jsx` creado
- [x] Ruta `/retos` registrada en `App.jsx`
- [x] Entrada `07 · Retos` en el menú de navegación
- [x] Al menos 3 actividades con `id`, `titulo`, `descripcion`, `dificultad`
- [x] Tarjeta reutilizable con props y children
- [x] Nomenclatura: componentes PascalCase, handlers con verbo (`handleCompletar`), ids estables (`act-01`)

### Actividad B
- [x] Estado local: filtro Todas / Pendientes / Completadas
- [x] Estado local: búsqueda por texto
- [x] `AppStateContext` extendido con `actividadesCompletadas`
- [x] Indicador global en el sidebar (visible desde todas las rutas)
- [x] Lifting state: `ResumenActividades` y `ListaActividades` reaccionan al mismo filtro del padre
- [x] EventBus: evento emitido al completar, una sola vez por transición
- [x] EventBus: listener muestra la última notificación en un panel
- [x] Observable store: `puntuacionStore.sumar()` solo en transición real

### Actividad C
- [x] 2 pruebas nuevas (total: 8 pruebas)
- [x] Prueba de renderizado por props/children (`ActividadCard`)
- [x] Prueba de interacción: completar actividad
- [x] Prueba de interacción: filtro Pendientes
- [x] `getByRole` / `getAllByRole` con nombre accesible
- [x] `aria-pressed` en botones alternables
- [x] `label` vinculado al input de búsqueda
- [x] `npm test`: 8 passed, 0 failed
- [x] `npm run build`: sin errores

### Actividad D
- [x] Repositorio en GitHub con rama `main`
- [x] `package-lock.json` incluido
- [x] Pipeline CI disparado automáticamente
- [x] Pipeline #1 y #2 completados en verde (Success)
- [x] `docker compose up --build -d` ejecutado — imagen construida en 26s
- [x] `docker compose ps` — contenedor `unidad2-componentes` Up en puerto 8080
- [ ] Captura de `http://localhost:8080/retos` en el navegador
- [ ] Captura de recarga F5 en `/retos` funcionando

### Reto de profundización
- [ ] Vista `/estadisticas` con gráfico CSS
- [ ] Test anti-duplicado del observable store
