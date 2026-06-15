import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { LandingPage } from './LandingPage';

const MOTION_PROPS = new Set([
  'animate', 'initial', 'exit', 'transition', 'variants',
  'whileInView', 'whileHover', 'whileTap', 'viewport', 'custom',
]);

vi.mock('framer-motion', async () => {
  const React = await import('react');

  const make = (tag: string) =>
    React.forwardRef<HTMLElement, Record<string, unknown>>(({ children, ...props }, ref) => {
      const clean: Record<string, unknown> = { ref };
      for (const key of Object.keys(props)) {
        if (!MOTION_PROPS.has(key)) clean[key] = props[key];
      }
      return React.createElement(tag, clean, children as React.ReactNode);
    });

  return {
    motion: {
      div: make('div'),
      span: make('span'),
      p: make('p'),
      section: make('section'),
      text: make('text'),
      g: make('g'),
    },
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
  };
});

function renderLanding() {
  return render(
    <MemoryRouter>
      <LandingPage />
    </MemoryRouter>,
  );
}

describe('LandingPage', () => {
  it('renders the brand name in the navbar', () => {
    renderLanding();
    // Nav contains "Sanos y Salvos 🐾"; footer contains "Sanos y Salvos" (no emoji)
    expect(screen.getByText('Sanos y Salvos 🐾')).toBeInTheDocument();
  });

  it('renders the main hero heading', () => {
    renderLanding();
    expect(screen.getByRole('heading', { name: /Ayudamos a reunir/i })).toBeInTheDocument();
  });

  it('renders the "Comenzar ahora" CTA link', () => {
    renderLanding();
    expect(screen.getByText(/Comenzar ahora/i)).toBeInTheDocument();
  });

  it('renders all three feature cards', () => {
    renderLanding();
    expect(screen.getByText('Reporta en segundos')).toBeInTheDocument();
    expect(screen.getByText('Visualiza en el mapa')).toBeInTheDocument();
    expect(screen.getByText('Recupera a tu mascota')).toBeInTheDocument();
  });

  it('renders the vet CTA section', () => {
    renderLanding();
    expect(screen.getByText('¿Eres veterinaria?')).toBeInTheDocument();
    expect(screen.getByText('Registrar mi veterinaria')).toBeInTheDocument();
  });

  it('renders the chip education section', () => {
    renderLanding();
    expect(screen.getByText(/Sobre el chip de identificación/i)).toBeInTheDocument();
  });

  it('renders nav login and register links', () => {
    renderLanding();
    expect(screen.getByText('Iniciar sesión')).toBeInTheDocument();
    // "Registrarse" appears in nav and possibly vet CTA; at least one should exist
    expect(screen.getAllByText('Registrarse').length).toBeGreaterThan(0);
  });

  it('renders the footer', () => {
    renderLanding();
    expect(screen.getByText(/Proyecto FullStack III/i)).toBeInTheDocument();
  });
});
