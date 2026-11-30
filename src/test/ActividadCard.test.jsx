// TEST 04 · ACTIVIDADCARD — RENDERIZADO POR PROPS Y CHILDREN
// Verifica que el componente presenta correctamente los datos recibidos
// y que el children adicional se muestra dentro de la tarjeta.
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ActividadCard from '../components/ActividadCard.jsx';

const actividadEjemplo = {
  id: 'act-01',
  titulo: 'Implementar componentes',
  descripcion: 'Crea componentes reutilizables con props y children.',
  dificultad: 'Media',
};

describe('ActividadCard', () => {
  it('presenta props y children correctamente', () => {
    // ARRANGE / ACT: montar la tarjeta con props y un children adicional.
    render(
      <ActividadCard
        actividad={actividadEjemplo}
        completada={false}
        onCompletar={() => {}}
      >
        <p>Información extra para el estudiante</p>
      </ActividadCard>
    );

    // ASSERT: título, descripción, badge de dificultad y children visibles.
    expect(
      screen.getByRole('heading', { name: 'Implementar componentes' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('Crea componentes reutilizables con props y children.')
    ).toBeInTheDocument();
    expect(screen.getByText('Media')).toBeInTheDocument();
    expect(screen.getByText('Información extra para el estudiante')).toBeInTheDocument();
  });

  it('muestra el botón habilitado cuando la actividad está pendiente', () => {
    render(
      <ActividadCard
        actividad={actividadEjemplo}
        completada={false}
        onCompletar={() => {}}
      />
    );

    // getByRole debe encontrar exactamente uno; si hay varios usamos getAllByRole[0].
    const botones = screen.getAllByRole('button', { name: 'Marcar completada' });
    expect(botones[0]).not.toBeDisabled();
    expect(botones[0]).toHaveAttribute('aria-pressed', 'false');
  });

  it('deshabilita el botón y muestra el badge cuando la actividad está completada', () => {
    render(
      <ActividadCard
        actividad={actividadEjemplo}
        completada={true}
        onCompletar={() => {}}
      />
    );

    const botones = screen.getAllByRole('button', { name: '✓ Completada' });
    expect(botones[0]).toBeDisabled();
    expect(botones[0]).toHaveAttribute('aria-pressed', 'true');
  });
});
