// COMPONENTE REUTILIZABLE: estandariza el formato de cada experimento.
// PROPS: numero, titulo, objetivo y archivos son datos suministrados por la página.
// CHILDREN: el contenido JSX entre <DemoSection> y </DemoSection> se inserta
// dentro de .lab-box; por eso este componente sirve para experimentos distintos.
export default function DemoSection({ numero, titulo, objetivo, archivos, children }) {
  return (
    <section className="demo-section" aria-labelledby={`seccion-${numero}`}>
      {/* El id enlaza la sección con su título accesible (aria-labelledby). */}
      <div className="section-heading">
        <span className="eyebrow">Experimento {numero}</span>
        <h2 id={`seccion-${numero}`}>{titulo}</h2>
      </div>
      <p className="lead">{objetivo}</p>
      <div className="lab-box">{children}</div>
      <p className="source-note">
        <strong>Inspecciona el código:</strong> <code>{archivos}</code>
      </p>
    </section>
  );
}
