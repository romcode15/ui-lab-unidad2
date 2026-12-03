export default function PageFrame({ titulo, children }) {
  return (
    <div className="page-content">
      <div className="page-intro">
        <h1>{titulo}</h1>
      </div>
      {children}
    </div>
  );
}
