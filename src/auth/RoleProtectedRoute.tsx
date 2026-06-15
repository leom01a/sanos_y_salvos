import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './useAuth';

interface Props {
  allowedRoles: number[];
  redirectTo?: string;
}

export function RoleProtectedRoute({ allowedRoles, redirectTo = '/mapa' }: Props) {
  const { isAuthenticated, isLoading, hasRole } = useAuth();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-crema-100">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-terracota-500 border-t-transparent" />
          <p className="text-carbon font-medium">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.some((r) => hasRole(r))) {
    return <Navigate to={redirectTo} replace />;
  }

  return <Outlet />;
}
