import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { RegisterPage } from './RegisterPage';

const mockNavigate = vi.fn();
const mockRegister = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});

vi.mock('@/auth/useAuth', () => ({
  useAuth: () => ({ register: mockRegister }),
}));

vi.mock('react-hot-toast', () => ({
  default: { success: vi.fn(), error: vi.fn() },
}));

function renderRegister() {
  return render(
    <MemoryRouter>
      <RegisterPage />
    </MemoryRouter>,
  );
}

describe('RegisterPage', () => {
  it('renders username, email, and password fields', () => {
    renderRegister();
    expect(screen.getByLabelText('Usuario')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Contraseña')).toBeInTheDocument();
  });

  it('renders the submit button', () => {
    renderRegister();
    expect(screen.getByRole('button', { name: /Crear cuenta/i })).toBeInTheDocument();
  });

  it('shows validation errors on empty submission', async () => {
    const user = userEvent.setup();
    renderRegister();

    await user.click(screen.getByRole('button', { name: /Crear cuenta/i }));

    await waitFor(() => {
      expect(screen.getByText(/Mínimo 3 caracteres/i)).toBeInTheDocument();
      expect(screen.getByText(/Email inválido/i)).toBeInTheDocument();
      expect(screen.getByText(/Mínimo 6 caracteres/i)).toBeInTheDocument();
    });
  });

  it('shows error when username contains invalid characters', async () => {
    const user = userEvent.setup();
    renderRegister();

    await user.type(screen.getByLabelText('Usuario'), 'user name!');
    await user.click(screen.getByRole('button', { name: /Crear cuenta/i }));

    await waitFor(() => {
      expect(screen.getByText(/Solo letras, números y guiones bajos/i)).toBeInTheDocument();
    });
  });

  it('calls register with correct data on valid submission', async () => {
    mockRegister.mockResolvedValueOnce(undefined);
    const user = userEvent.setup();
    renderRegister();

    await user.type(screen.getByLabelText('Usuario'), 'nuevouser');
    await user.type(screen.getByLabelText('Email'), 'nuevo@example.com');
    await user.type(screen.getByLabelText('Contraseña'), 'secret123');
    await user.click(screen.getByRole('button', { name: /Crear cuenta/i }));

    await waitFor(() => {
      expect(mockRegister).toHaveBeenCalledWith({
        username: 'nuevouser',
        email: 'nuevo@example.com',
        password: 'secret123',
      });
    });
  });

  it('navigates to /mapa after successful registration', async () => {
    mockRegister.mockResolvedValueOnce(undefined);
    const user = userEvent.setup();
    renderRegister();

    await user.type(screen.getByLabelText('Usuario'), 'nuevouser');
    await user.type(screen.getByLabelText('Email'), 'nuevo@example.com');
    await user.type(screen.getByLabelText('Contraseña'), 'pass1234');
    await user.click(screen.getByRole('button', { name: /Crear cuenta/i }));

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/mapa');
    });
  });

  it('shows error toast when registration throws', async () => {
    const toast = await import('react-hot-toast');
    mockRegister.mockRejectedValueOnce(new Error('El usuario ya existe'));
    const user = userEvent.setup();
    renderRegister();

    await user.type(screen.getByLabelText('Usuario'), 'existing');
    await user.type(screen.getByLabelText('Email'), 'e@e.com');
    await user.type(screen.getByLabelText('Contraseña'), 'pass123');
    await user.click(screen.getByRole('button', { name: /Crear cuenta/i }));

    await waitFor(() => {
      expect(toast.default.error).toHaveBeenCalled();
    });
  });

  it('toggles password visibility', async () => {
    const user = userEvent.setup();
    renderRegister();

    const passwordInput = screen.getByLabelText('Contraseña');
    expect(passwordInput).toHaveAttribute('type', 'password');

    await user.click(screen.getByLabelText('Mostrar contraseña'));
    expect(passwordInput).toHaveAttribute('type', 'text');
  });

  it('renders a link to the login page', () => {
    renderRegister();
    expect(screen.getByText(/Iniciar sesión/)).toBeInTheDocument();
  });
});
