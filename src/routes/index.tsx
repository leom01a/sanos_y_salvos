import { createBrowserRouter } from 'react-router-dom';
import { ProtectedRoute } from '@/auth/ProtectedRoute';
import { RoleProtectedRoute } from '@/auth/RoleProtectedRoute';
import { LandingPage } from '@/features/landing/LandingPage';
import { LoginPage } from '@/features/auth/LoginPage';
import { RegisterPage } from '@/features/auth/RegisterPage';
import { MapPage } from '@/features/map/MapPage';
import { ProfilePage } from '@/features/profile/ProfilePage';
import { UserProfilePage } from '@/features/user-profile/UserProfilePage';
import { RegisterVetPage } from '@/features/vet-register/RegisterVetPage';
import { AdminVetRequestsPage } from '@/features/admin/AdminVetRequestsPage';
import { AdoptPage } from '@/features/adopt/AdoptPage';
import { ROLE_ADMIN, ROLE_REFUGIO, ROLE_USER } from '@/types/api';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: '/mapa',
        element: <MapPage />,
      },
      {
        path: '/perfil',
        element: <ProfilePage />,
      },
      {
        path: '/adopcion',
        element: <AdoptPage />,
      },
    ],
  },
  {
    element: <RoleProtectedRoute allowedRoles={[ROLE_USER]} />,
    children: [
      {
        path: '/mi-perfil',
        element: <UserProfilePage />,
      },
    ],
  },
  {
    element: <RoleProtectedRoute allowedRoles={[ROLE_REFUGIO]} />,
    children: [
      {
        path: '/registrar-veterinaria',
        element: <RegisterVetPage />,
      },
    ],
  },
  {
    element: <RoleProtectedRoute allowedRoles={[ROLE_ADMIN]} />,
    children: [
      {
        path: '/admin/solicitudes',
        element: <AdminVetRequestsPage />,
      },
    ],
  },
]);
