import { afterEach, describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';
import { AppStateProvider } from '../context/AppStateContext.jsx';
import { puntuacionStore } from '../lib/observableStore.js';

afterEach(() => puntuacionStore.reiniciar());

describe('Seguimiento integrado', () => {
  it('completa con teclado y conserva el avance al navegar a estadísticas y regresar', async () => {
    puntuacionStore.reiniciar();
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/retos']}>
        <AppStateProvider><App /></AppStateProvider>
      </MemoryRouter>
    );

    const tarjeta = screen.getByRole('article', { name: 'Actividad: Implementar componentes reutilizables' });
    const completar = within(tarjeta).getByRole('button', { name: 'Marcar completada' });
    completar.focus();
    await user.keyboard('{Enter}');

    expect(within(tarjeta).getByRole('button', { name: '✓ Completada' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Retos completados').parentElement).toHaveTextContent('Retos completados 1');
    expect(screen.getByText('✓ Actividad completada: "Implementar componentes reutilizables"')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Puntuación observada: 1');

    await user.click(screen.getByRole('link', { name: '08 · Estadísticas' }));
    expect(screen.getByRole('img', { name: 'Avance: 20%' })).toBeInTheDocument();
    expect(screen.getByText('Puntos acumulados:')).toHaveTextContent('Puntos acumulados: 1');

    await user.click(screen.getByRole('link', { name: '07 · Retos' }));
    expect(screen.getByRole('button', { name: '✓ Completada' })).toBeDisabled();
    expect(puntuacionStore.getSnapshot().puntos).toBe(1);
  });
});
