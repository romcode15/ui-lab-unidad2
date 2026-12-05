// TEST 03 · CONTEXT API
// Patrón Arrange (preparar) -> Act (actuar) -> Assert (comprobar).
// Testing Library verifica lo que observa un usuario, no variables internas.
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AppStateProvider, useAppState } from '../context/AppStateContext.jsx';
import { escucharActividadesCompletadas } from '../lib/eventBus.js';
import { puntuacionStore } from '../lib/observableStore.js';

function CompletitudDemo() {
  const { actividadesCompletadas, completarActividad } = useAppState();
  return (
    <>
      <button onClick={() => {
        completarActividad('act-01');
        completarActividad('act-01');
      }}>Completar dos veces</button>
      <output>Completadas: {actividadesCompletadas.length}</output>
    </>
  );
}

// Componente de apoyo para consumir el Context durante la prueba.
function FavoritosDemo() {
  const { favoritos, alternarFavorito } = useAppState();
  return (
    <>
      <button onClick={() => alternarFavorito('React')}>Alternar React</button>
      <output>Favoritos: {favoritos.length}</output>
    </>
  );
}

describe('Context API', () => {
  it('registra una sola transición ante dos llamadas antes del siguiente render', async () => {
    const user = userEvent.setup();
    puntuacionStore.reiniciar();
    const recibirEvento = vi.fn();
    const dejarDeEscuchar = escucharActividadesCompletadas(recibirEvento);
    render(<AppStateProvider><CompletitudDemo /></AppStateProvider>);
    try {
      await user.click(screen.getByRole('button', { name: 'Completar dos veces' }));
      expect(screen.getByText('Completadas: 1')).toBeInTheDocument();
      expect(recibirEvento).toHaveBeenCalledTimes(1);
      expect(recibirEvento).toHaveBeenCalledWith('act-01');
      expect(puntuacionStore.getSnapshot().puntos).toBe(1);
    } finally {
      dejarDeEscuchar();
      puntuacionStore.reiniciar();
    }
  });

  it('comparte un estado global reactivo', async () => {
    // ARRANGE: montar el proveedor y un componente que consume su estado.
    const user = userEvent.setup();
    render(<AppStateProvider><FavoritosDemo /></AppStateProvider>);
    expect(screen.getByText('Favoritos: 0')).toBeInTheDocument();

    // ACT: simular el clic real sobre el botón.
    await user.click(screen.getByRole('button', { name: /alternar react/i }));

    // ASSERT: confirmar que la vista se actualizó a 1 favorito.
    expect(screen.getByText('Favoritos: 1')).toBeInTheDocument();
  });
});
