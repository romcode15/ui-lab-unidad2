// COMPONENTE REUTILIZABLE: resumen numérico de actividades (Actividad A + B)
// Responsabilidad: mostrar cuántas actividades tiene el filtro activo,
// cuántas están completadas y cuántas pendientes.
//
// Recibe los datos como props desde RetosPage (lifting state):
// cuando el filtro cambia en RetosPage, este componente y ListaActividades
// reaccionan al mismo valor mantenido en el padre.
//
// Props:
//   total      — número total de actividades visibles con el filtro actual
//   completadas — número de actividades completadas
//   pendientes  — número de actividades pendientes

export default function ResumenActividades({ total, completadas, pendientes }) {
  return (
    <div className="resumen-actividades" aria-label="Resumen de actividades">
      <div className="resumen-actividades__item">
        <span className="resumen-actividades__num">{total}</span>
        <span className="resumen-actividades__label">Total visibles</span>
      </div>
      <div className="resumen-actividades__item">
        <span className="resumen-actividades__num resumen-actividades__num--ok">
          {completadas}
        </span>
        <span className="resumen-actividades__label">Completadas</span>
      </div>
      <div className="resumen-actividades__item">
        <span className="resumen-actividades__num resumen-actividades__num--pend">
          {pendientes}
        </span>
        <span className="resumen-actividades__label">Pendientes</span>
      </div>
    </div>
  );
}
