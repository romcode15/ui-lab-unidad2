// TEST 02 · LIFTING STATE
// Dos hijos deben actualizarse cuando el usuario escribe una sola vez.
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EditorCompartido from '../components/EditorCompartido.jsx';

describe('EditorCompartido', () => {
  it('sincroniza dos componentes al modificar un estado elevado', async () => {
    // ARRANGE: renderizar el componente y obtener su textbox accesible.
    const user = userEvent.setup();
    render(<EditorCompartido />);
    const entrada = screen.getByRole('textbox', { name: /texto que comparten/i });

    // ACT: imitar borrar y escribir en el campo.
    await user.clear(entrada);
    await user.type(entrada, 'Mensaje común');

    // ASSERT: ambas vistas muestran el mismo texto recibido por props.
    expect(screen.getAllByText('Mensaje común')).toHaveLength(2);
  });
});
