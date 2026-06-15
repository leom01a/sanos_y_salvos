import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { PetCard } from './PetCard';
import type { PetDto } from '@/types/api';

vi.mock('react-leaflet', () => ({
  MapContainer: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  TileLayer: () => null,
  Marker: () => null,
  useMapEvents: () => ({}),
}));

vi.mock('@/auth/useAuth', () => ({
  useAuth: () => ({ user: { username: 'owner', email: 'o@o.com', roles: [2] } }),
}));

vi.mock('@/lib/supabase/uploadImage', () => ({
  validateImageFile: vi.fn(() => null),
  uploadPetImage: vi.fn(() => Promise.resolve('https://cdn.example.com/pet.jpg')),
  uploadVetImage: vi.fn(() => Promise.resolve('')),
}));

const markFoundMock = { mutateAsync: vi.fn(), isPending: false };
const markLostMock = { mutateAsync: vi.fn(), isPending: false };
const deletePetMock = { mutateAsync: vi.fn(), isPending: false };

vi.mock('@/features/profile/hooks/useMyPets', () => ({
  useMarkFound: () => markFoundMock,
  useMarkLost: () => markLostMock,
  useDeletePet: () => deletePetMock,
  useMyPets: () => ({ data: [], isLoading: false }),
  useUpdatePet: () => ({ mutateAsync: vi.fn(), isPending: false }),
}));

vi.mock('react-hot-toast', () => ({
  default: { success: vi.fn(), error: vi.fn() },
}));

const basePet: PetDto = {
  id: 1,
  name: 'Firulais',
  type: 'DOG',
  age: 3,
  ownerId: 10,
  latitude: -33.45,
  longitude: -70.67,
  lost: false,
};

function renderCard(pet: PetDto = basePet) {
  return render(
    <MemoryRouter>
      <PetCard pet={pet} />
    </MemoryRouter>,
  );
}

describe('PetCard', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the pet name', () => {
    renderCard();
    expect(screen.getByText(/Firulais/)).toBeInTheDocument();
  });

  it('shows "✅ En casa" badge when pet is not lost', () => {
    renderCard({ ...basePet, lost: false });
    expect(screen.getByText(/En casa/)).toBeInTheDocument();
  });

  it('shows "⚠️ Perdida" badge when pet is lost', () => {
    renderCard({ ...basePet, lost: true });
    expect(screen.getByText(/Perdida/)).toBeInTheDocument();
  });

  it('shows "Marcar perdida" button when pet is at home', () => {
    renderCard({ ...basePet, lost: false });
    expect(screen.getByText(/Marcar perdida/)).toBeInTheDocument();
  });

  it('shows "Marcar encontrada" button when pet is lost', () => {
    renderCard({ ...basePet, lost: true });
    expect(screen.getByText(/Marcar encontrada/)).toBeInTheDocument();
  });

  it('calls markLost when "Marcar perdida" is clicked', async () => {
    const user = userEvent.setup();
    renderCard({ ...basePet, lost: false });

    await user.click(screen.getByText(/Marcar perdida/));
    expect(markLostMock.mutateAsync).toHaveBeenCalledOnce();
  });

  it('calls markFound when "Marcar encontrada" is clicked', async () => {
    const user = userEvent.setup();
    renderCard({ ...basePet, lost: true });

    await user.click(screen.getByText(/Marcar encontrada/));
    expect(markFoundMock.mutateAsync).toHaveBeenCalledOnce();
  });

  it('opens confirm dialog when "Eliminar" is clicked', async () => {
    const user = userEvent.setup();
    renderCard();

    await user.click(screen.getByText('Eliminar'));
    expect(screen.getByText('Eliminar mascota')).toBeInTheDocument();
    expect(screen.getByText(/Seguro que quieres eliminar a Firulais/)).toBeInTheDocument();
  });

  it('renders pet image when imageUrl is provided', () => {
    renderCard({ ...basePet, imageUrl: 'https://cdn.example.com/dog.jpg' });
    expect(screen.getByAltText('Firulais')).toBeInTheDocument();
  });

  it('renders emoji placeholder when no imageUrl', () => {
    renderCard({ ...basePet, imageUrl: undefined });
    // The emoji div is present (no img tag)
    expect(screen.queryByAltText('Firulais')).not.toBeInTheDocument();
  });
});
