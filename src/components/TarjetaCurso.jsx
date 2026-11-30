// EXPERIMENTO PROPS + CHILDREN (React)
// titulo: prop obligatoria utilizada en el encabezado.
// categoria/nivel: props con valores predeterminados cuando el padre las omite.
// children: contenido insertado por el padre; puede incluir texto, JSX o botones.
// NOTA: una prop la controla el padre; el hijo no debe modificarla directamente.
export default function TarjetaCurso({ titulo, categoria = 'General', nivel = 'Inicial', children }) {
  return (
    <article className="course-card">
      <span className="tag">{categoria}</span>
      <h3>{titulo}</h3>
      <p><strong>Nivel:</strong> {nivel}</p>
      <div className="course-body">
        {/* El mismo componente puede mostrar un contenido interno diferente. */}
        {children}
      </div>
    </article>
  );
}
