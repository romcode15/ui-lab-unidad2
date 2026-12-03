export default function TarjetaCurso({ titulo, categoria = 'General', nivel = 'Inicial', children }) {
  return (
    <article className="course-card">
      <span className="tag">{categoria}</span>
      <h3>{titulo}</h3>
      <p><strong>Nivel:</strong> {nivel}</p>
      <div className="course-body">
        {children}
      </div>
    </article>
  );
}
