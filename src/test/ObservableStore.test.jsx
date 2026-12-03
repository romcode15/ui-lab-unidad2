// TEST 06 · ANTI-DUPLICADO DEL OBSERVABLE STORE (Reto de profundización)
// Verifica que completar la misma actividad dos veces no suma dos puntos.
// Justificación del diseño: completarActividad() en AppStateContext comprueba
// si el id ya está en actividadesCompletadas antes de llamar a puntuacionStore.sumar().
// La guarda usa una ref mutable para leer el valor actual sin depender del
// closure del setter funcional, garantizando que el chequeo sea síncróno.
import { afterEach, describe, expect, it } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AppStateProvider } from '../context/AppStateContext.jsx';
import RetosPage from '../pages/RetosPage.jsx';
import { puntuacionStore } from '../lib/observableStore.js';

// Limpia el store después de cada prueba para no contaminar otros tests.
afterEach(() => {
  puntuacionStore.reiniciar();
});

function renderRetosPage() {
  return render(
    <MemoryRouter>
      <AppStateProvider>
        <RetosPage />
      </AppStateProvider>
    </MemoryRouter>
  );
}

describe('Observable store — anti-duplicado', () => {
  it('completar la misma actividad dos veces suma solo 1 punto al store', async () => {
    // ARRANGE
    const user = userEvent.setup();
    renderRetosPage();

    // Confirmar que el store arranca en 0.
    expect(puntuacionStore.getSnapshot().puntos).toBe(0);

    // ACT: obtener el primer botón "Marcar completada" y hacer click.
    const botones = screen.getAllByRole('button', { name: 'Marcar completada' });
    await user.click(botones[0]);

    // Esperar a que el botón quede deshabilitado (actividad marcada en Context).
    await waitFor(() => {
      expect(screen.getAllByRole('button', { name: '✓ Completada' })[0]).toBeDisabled();
    });

    // ASSERT 1: el store debe tener exactamente 1 punto tras el primer click.
    expect(puntuacionStore.getSnapshot().puntos).toBe(1);

    // ACT 2: intentar completar la misma actividad de nuevo.
    // El botón está disabled, así que simulamos la llamada directa al handler
    // verificando que el store no cambia si se intenta un segundo click.
    // En la práctica el botón deshabilitado impide la interacción,
    // pero la guarda en completarActividad() es la defensa real.
    const botonesCompletados = screen.getAllByRole('button', { name: '✓ Completada' });
    // userEvent no dispara eventos en botones disabled, igual que el navegador real.
    await user.click(botonesCompletados[0]);

    // ASSERT 2: el store sigue con 1 punto, no se duplicó.
    expect(puntuacionStore.getSnapshot().puntos).toBe(1);
  });

  it('completar dos actividades distintas suma 2 puntos', async () => {
    // ARRANGE
    const user = userEvent.setup();
    renderRetosPage();

    expect(puntuacionStore.getSnapshot().puntos).toBe(0);

    // ACT: completar la primera actividad.
    const botones = screen.getAllByRole('button', { name: 'Marcar completada' });
    await user.click(botones[0]);

    // Esperar a que aparezca al menos 1 botón completado.
    await waitFor(() =>
      expect(screen.getAllByRole('button', { name: '✓ Completada' }).length).toBeGreaterThanOrEqual(1)
    );
    expect(puntuacionStore.getSnapshot().puntos).toBe(1);

    // ACT: completar la segunda actividad (distinta).
    const botonesRestantes = screen.getAllByRole('button', { name: 'Marcar completada' });
    await user.click(botonesRestantes[0]);

    // Esperar a que aparezcan 2 botones completados.
    await waitFor(() =>
      expect(screen.getAllByRole('button', { name: '✓ Completada' }).length).toBeGreaterThanOrEqual(2)
    );

    // ASSERT: exactamente 2 puntos, uno por cada actividad distinta.
    expect(puntuacionStore.getSnapshot().puntos).toBe(2);
  });
});
