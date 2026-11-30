// COMPONENTE REUTILIZABLE: lista de tarjetas de actividad (Actividad A + B)
// Responsabilidad: iterar sobre el arreglo filtrado y renderizar una
// ActividadCard por cada elemento. No conoce el criterio de filtrado;
// solo recibe la lista ya resuelta desde el padre (RetosPage).
//
// Props:
//   actividades        — arreglo de objetos actividad ya filtrado
//   actividadesCompletadas — arreglo de ids completados (del Context)
//   onCompletar        — callback(id) que el padre maneja

import ActividadCard from './ActividadCard.jsx';

export default function ListaActividades({ actividades, actividadesCompletadas, onCompletar }) {
  if (actividades.length === 0) {
    return (
      <p className="hint" role="status">
        No hay actividades que coincidan con el filtro seleccionado.
      </p>
    );
  }

  return (
    <div className="lista-actividades" role="list" aria-label="Actividades académicas">
      {actividades.map((act) => (
        // role="listitem" semántico para cada tarjeta dentro del list
        <div key={act.id} role="listitem">
          <ActividadCard
            actividad={act}
            completada={actividadesCompletadas.includes(act.id)}
            onCompletar={() => onCompletar(act.id)}
          >
            {/* children: información adicional insertada por el padre de la lista */}
            <p className="hint">
              <strong>ID:</strong> {act.id}
            </p>
          </ActividadCard>
        </div>
      ))}
    </div>
  );
}
