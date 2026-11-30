// COMPONENTE DE PRESENTACIÓN: todas las vistas usan un encabezado uniforme.
// La página padre decide el texto y los experimentos que se muestran.
// Esto ejemplifica composición: PageFrame no conoce la lógica interna de children.
export default function PageFrame({ etiqueta, titulo, resumen, explicacion, children }) {
  return (
    <div className="page-content">
      <div className="page-intro">
        <span className="eyebrow">{etiqueta}</span>
        <h1>{titulo}</h1>
        <p className="lead">{resumen}</p>
        <p className="concept">{explicacion}</p>
      </div>
      {/* Cada página pasa aquí tantos DemoSection como necesite. */}
      {children}
    </div>
  );
}
