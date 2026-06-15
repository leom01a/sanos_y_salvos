import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AppHeader } from './AppHeader';

const mockNavigate = vi.hoisted(() => vi.fn());
const mockLogout = vi.hoisted(() => vi.fn());
const mockUseAuth = vi.hoisted(() =>
  vi.fn(() => ({
    user: { username: 'testuser', email: 'test@example.com', roles: [2] },
    logout: mockLogout,
  })),
);

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});

vi.mock('@/auth/useAuth', () => ({ useAuth: mockUseAuth }));

function renderHeader() {
  return render(
    <MemoryRouter>
      <AppHeader />
    </MemoryRouter>,
  );
}

describe('AppHeader', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockUseAuth.mockReturnValue({
      user: { username: 'testuser', email: 'test@example.com', roles: [2] },
      logout: mockLogout,
    });
  });

  it('renders the brand link', () => {
    renderHeader();
    expect(screen.getByText('Sanos y Salvos')).toBeInTheDocument();
  });

  it('renders the username in the menu button', () => {
    renderHeader();
    expect(screen.getByText('testuser')).toBeInTheDocument();
  });

  it('opens the dropdown menu when the user button is clicked', async () => {
    const user = userEvent.setup();
    renderHeader();

    await user.click(screen.getByLabelText('Menú de usuario'));

    expect(screen.getByText('Perfil')).toBeInTheDocument();
    expect(screen.getByText('Registrar veterinaria')).toBeInTheDocument();
    expect(screen.getByText('Cerrar sesión')).toBeInTheDocument();
  });

  it('calls logout and navigates to "/" when "Cerrar sesión" is clicked', async () => {
    const user = userEvent.setup();
    renderHeader();

    await user.click(screen.getByLabelText('Menú de usuario'));
    await user.click(screen.getByText('Cerrar sesión'));

    expect(mockLogout).toHaveBeenCalledOnce();
    expect(mockNavigate).toHaveBeenCalledWith('/');
  });
});
