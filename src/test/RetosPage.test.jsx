// TEST 05 · RETOSPAGE — INTERACCIÓN: COMPLETAR Y FILTRAR
// Verifica que completar una actividad actualiza el estado global en Context
// y que el filtro de estado local oculta las actividades correctamente.
import { describe, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AppStateProvider } from '../context/AppStateContext.jsx';
import RetosPage from '../pages/RetosPage.jsx';

// Envuelve la página con los proveedores necesarios para pruebas aisladas.
function renderRetosPage() {
  return render(
    <MemoryRouter>
      <AppStateProvider>
        <RetosPage />
      </AppStateProvider>
    </MemoryRouter>
  );
}

describe('RetosPage', () => {
  it('muestra las actividades y permite completar una', async () => {
    // ARRANGE
    const user = userEvent.setup();
    renderRetosPage();

    // Verificar que hay actividades visibles (al menos el primer título).
    expect(
      screen.getByRole('heading', { name: 'Implementar componentes reutilizables' })
    ).toBeInTheDocument();

    // ACT: completar la primera actividad usando su botón accesible.
    const botones = screen.getAllByRole('button', { name: 'Marcar completada' });
    await user.click(botones[0]);

    // ASSERT: ese botón debe quedar deshabilitado (actividad completada).
    // Esperamos a que React re-renderice con el nuevo estado del Context.
    await waitFor(() => {
      const botonesCompletados = screen.getAllByRole('button', { name: '✓ Completada' });
      expect(botonesCompletados[0]).toBeDisabled();
    });
  });

  it('filtra las actividades al seleccionar "Pendientes"', async () => {
    // ARRANGE
    const user = userEvent.setup();
    renderRetosPage();

    // Completar la primera actividad y esperar a que el DOM se actualice.
    const botonesIniciales = screen.getAllByRole('button', { name: 'Marcar completada' });
    await user.click(botonesIniciales[0]);

    // Esperamos a que el botón quede deshabilitado antes de aplicar el filtro.
    await waitFor(() => {
      expect(screen.getAllByRole('button', { name: '✓ Completada' })[0]).toBeDisabled();
    });

    // ACT: aplicar filtro "Pendientes".
    const botonesFiltro = screen.getAllByRole('button', { name: 'Pendientes' });
    await user.click(botonesFiltro[0]);

    // ASSERT: la actividad completada ya no debe aparecer en la lista de tarjetas.
    // Verificamos que no quede ningún botón "✓ Completada" visible
    // (porque el filtro Pendientes excluye las completadas).
    await waitFor(() => {
      // Con filtro Pendientes no debe haber ningún botón de completada visible.
      expect(
        screen.queryAllByRole('button', { name: '✓ Completada' })
      ).toHaveLength(0);
    });

    // El filtro activo debe indicar aria-pressed true.
    expect(botonesFiltro[0]).toHaveAttribute('aria-pressed', 'true');
  });
});
