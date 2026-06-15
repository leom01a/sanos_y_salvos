import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { MyVetCard } from './MyVetCard';
import type { VetDto } from '@/types/api';

vi.mock('react-leaflet', () => ({
  MapContainer: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  TileLayer: () => null,
  Marker: () => null,
  useMapEvents: () => ({}),
}));

const mockUseAuth = vi.hoisted(() => vi.fn(() => ({ hasRole: () => false })));
vi.mock('@/auth/useAuth', () => ({ useAuth: mockUseAuth }));

const mockUseMyVet = vi.hoisted(() =>
  vi.fn(() => ({ data: undefined, isLoading: false, isError: false })),
);
vi.mock('@/features/profile/hooks/useMyVet', () => ({ useMyVet: mockUseMyVet }));

const mockVet: VetDto = {
  id: 1,
  name: 'Clínica San Roque',
  address: 'Av. Providencia 1234',
  phone: '+56 9 1234 5678',
  latitude: -33.45,
  longitude: -70.67,
};

function renderCard() {
  return render(
    <MemoryRouter>
      <MyVetCard />
    </MemoryRouter>,
  );
}

describe('MyVetCard', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUseAuth.mockReturnValue({ hasRole: () => false });
    mockUseMyVet.mockReturnValue({ data: undefined, isLoading: false, isError: false });
  });

  it('shows contact message when user does not have ROLE_REFUGIO', () => {
    renderCard();
    expect(screen.getByText('¿Tienes una veterinaria?')).toBeInTheDocument();
    expect(screen.getByText(/contacto@sanosysalvos\.cl/i)).toBeInTheDocument();
  });

  it('does not show the vet data form for non-vet users', () => {
    renderCard();
    // Vet data card shows an "Editar" button — non-vet view must not
    expect(screen.queryByText('Editar')).not.toBeInTheDocument();
  });

  it('shows loading spinner while fetching for vet users', () => {
    mockUseAuth.mockReturnValue({ hasRole: () => true });
    mockUseMyVet.mockReturnValue({ data: undefined, isLoading: true, isError: false });
    renderCard();
    expect(screen.getByText('Mi veterinaria')).toBeInTheDocument();
  });

  it('shows error message when fetch fails', () => {
    mockUseAuth.mockReturnValue({ hasRole: () => true });
    mockUseMyVet.mockReturnValue({ data: undefined, isLoading: false, isError: true });
    renderCard();
    expect(screen.getByText(/No se pudo cargar/i)).toBeInTheDocument();
  });

  it('renders vet name, address, and phone when data is loaded', () => {
    mockUseAuth.mockReturnValue({ hasRole: () => true });
    mockUseMyVet.mockReturnValue({ data: mockVet, isLoading: false, isError: false });
    renderCard();
    expect(screen.getByText('Clínica San Roque')).toBeInTheDocument();
    expect(screen.getByText(/Av\. Providencia 1234/)).toBeInTheDocument();
    expect(screen.getByText(/\+56 9 1234 5678/)).toBeInTheDocument();
  });

  it('shows "Editar" button when vet data is present', () => {
    mockUseAuth.mockReturnValue({ hasRole: () => true });
    mockUseMyVet.mockReturnValue({ data: mockVet, isLoading: false, isError: false });
    renderCard();
    expect(screen.getByText('Editar')).toBeInTheDocument();
  });

  it('renders vet image when imageUrl is set', () => {
    mockUseAuth.mockReturnValue({ hasRole: () => true });
    mockUseMyVet.mockReturnValue({
      data: { ...mockVet, imageUrl: 'https://cdn.example.com/vet.jpg' },
      isLoading: false,
      isError: false,
    });
    renderCard();
    expect(screen.getByAltText('Clínica San Roque')).toBeInTheDocument();
  });
});
