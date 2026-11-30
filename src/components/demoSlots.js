// EXPERIMENTO SLOT NATIVO: este archivo usa Web Components, NO componentes React.
// - Light DOM: contenido escrito entre <demo-slots>...</demo-slots>.
// - Shadow DOM: plantilla interna creada con attachShadow().
// - <slot name="encabezado"> recibe elementos con slot="encabezado".
// - <slot> sin nombre recibe el resto del contenido.
// Compáralo con children de React en TarjetaCurso.jsx: se parecen en finalidad,
// pero utilizan tecnologías y mecanismos de renderización diferentes.
class DemoSlots extends HTMLElement {
  constructor() {
    super();

    // mode: 'open' permite inspeccionar shadowRoot desde DevTools.
    // La plantilla tiene estilos encapsulados que no se aplican fuera de ella.
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <style>
        .panel { border: 2px dashed #5b73ad; padding: 1rem; border-radius: .8rem; background: #f7f9ff; color: #172b4d; }
        header { font-size: 1.05rem; font-weight: 700; margin-bottom: .5rem; }
      </style>
      <div class="panel">
        <header><slot name="encabezado">Encabezado predeterminado</slot></header>
        <div><slot>Contenido predeterminado</slot></div>
      </div>`;
  }
}

// El navegador debe registrar una etiqueta custom una sola vez.
// customElements.get evita un error si el módulo se evalúa otra vez durante desarrollo.
if (!customElements.get('demo-slots')) {
  customElements.define('demo-slots', DemoSlots);
}
