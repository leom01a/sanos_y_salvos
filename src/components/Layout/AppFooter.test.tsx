import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AppFooter } from './AppFooter';

describe('AppFooter', () => {
  it('renders brand name', () => {
    render(<AppFooter />);
    expect(screen.getByText('Sanos y Salvos')).toBeInTheDocument();
  });

  it('renders project attribution', () => {
    render(<AppFooter />);
    expect(screen.getByText(/Proyecto FullStack III/i)).toBeInTheDocument();
  });

  it('renders tagline', () => {
    render(<AppFooter />);
    expect(screen.getByText(/mascotas de Chile/i)).toBeInTheDocument();
  });
});
