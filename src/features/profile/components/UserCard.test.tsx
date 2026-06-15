import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { UserCard } from './UserCard';

const mockUseAuth = vi.hoisted(() =>
  vi.fn(() => ({
    user: { username: 'juanperez', email: 'juan@example.com', roles: [2] },
  })),
);

vi.mock('@/auth/useAuth', () => ({ useAuth: mockUseAuth }));

describe('UserCard', () => {
  beforeEach(() => {
    mockUseAuth.mockReturnValue({
      user: { username: 'juanperez', email: 'juan@example.com', roles: [2] },
    });
  });

  it('renders the username', () => {
    render(<UserCard />);
    expect(screen.getByText('juanperez')).toBeInTheDocument();
  });

  it('renders the email', () => {
    render(<UserCard />);
    expect(screen.getByText('juan@example.com')).toBeInTheDocument();
  });

  it('renders "Usuario" badge for ROLE_USER (2)', () => {
    render(<UserCard />);
    expect(screen.getByText('Usuario')).toBeInTheDocument();
  });

  it('renders "Admin" badge for ROLE_ADMIN (1)', () => {
    mockUseAuth.mockReturnValueOnce({
      user: { username: 'admin', email: 'admin@example.com', roles: [1] },
    });
    render(<UserCard />);
    expect(screen.getByText('Admin')).toBeInTheDocument();
  });

  it('renders "Refugio" badge for ROLE_REFUGIO (3)', () => {
    mockUseAuth.mockReturnValueOnce({
      user: { username: 'refugio1', email: 'ref@example.com', roles: [3] },
    });
    render(<UserCard />);
    expect(screen.getByText('Refugio')).toBeInTheDocument();
  });

  it('renders a fallback label for an unknown role', () => {
    mockUseAuth.mockReturnValueOnce({
      user: { username: 'raro', email: 'raro@example.com', roles: [99] },
    });
    render(<UserCard />);
    expect(screen.getByText('Rol 99')).toBeInTheDocument();
  });

  it('renders multiple role badges', () => {
    mockUseAuth.mockReturnValueOnce({
      user: { username: 'superuser', email: 'su@example.com', roles: [1, 3] },
    });
    render(<UserCard />);
    expect(screen.getByText('Admin')).toBeInTheDocument();
    expect(screen.getByText('Refugio')).toBeInTheDocument();
  });
});
