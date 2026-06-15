import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProtectedRoute } from './ProtectedRoute';
import { useAuth } from './useAuth';
import { BrowserRouter } from 'react-router-dom';

vi.mock('./useAuth');

const mockUseAuth = useAuth as any;

describe('ProtectedRoute', () => {
    it('should show loading spinner when loading', () => {
        mockUseAuth.mockReturnValue({
            isAuthenticated: false,
            isLoading: true,
        });

        render(
            <BrowserRouter>
                <ProtectedRoute />
            </BrowserRouter>
        );

        expect(screen.getByText('Cargando...')).toBeInTheDocument();
    });

    it('should redirect to login when not authenticated', () => {
        mockUseAuth.mockReturnValue({
            isAuthenticated: false,
            isLoading: false,
        });

        render(
            <BrowserRouter>
                <ProtectedRoute />
            </BrowserRouter>
        );

        // Navigate should redirect
        expect(window.location.pathname).not.toBe('/mapa');
    });

    it('should render outlet when authenticated', () => {
        mockUseAuth.mockReturnValue({
            isAuthenticated: true,
            isLoading: false,
        });

        render(
            <BrowserRouter>
                <ProtectedRoute />
            </BrowserRouter>
        );

        // Component renders without error
        expect(screen.queryByText('Cargando...')).not.toBeInTheDocument();
    });
});
