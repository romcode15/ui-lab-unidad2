// TEST 01 · PROPS Y CHILDREN
// No examinamos el HTML interno del componente: comprobamos el contenido
// observable. Esto permite refactorizar la implementación sin romper el test.
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import TarjetaCurso from '../components/TarjetaCurso.jsx';

describe('TarjetaCurso', () => {
  it('presenta props y children', () => {
    // ARRANGE / ACT: montar el componente con props y contenido hijo.
    render(
      <TarjetaCurso titulo="Componentes" categoria="UI" nivel="Intermedio">
        <p>Contenido hijo</p>
      </TarjetaCurso>
    );

    // ASSERT: comprobar título, etiqueta de categoría y children renderizados.
    expect(screen.getByRole('heading', { name: 'Componentes' })).toBeInTheDocument();
    expect(screen.getByText('UI')).toBeInTheDocument();
    expect(screen.getByText('Contenido hijo')).toBeInTheDocument();
  });
});
