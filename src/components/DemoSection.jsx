export default function DemoSection({ titulo, children }) {
  return (
    <section className="demo-section" aria-labelledby={`seccion-${titulo}`}>
      <div className="section-heading">
        <h2 id={`seccion-${titulo}`}>{titulo}</h2>
      </div>
      <div className="lab-box">{children}</div>
    </section>
  );
}
