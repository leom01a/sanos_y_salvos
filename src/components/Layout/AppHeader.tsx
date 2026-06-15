import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/auth/useAuth';
import { LogOut, Stethoscope, User, ChevronDown, PawPrint } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { ROLE_ADMIN, ROLE_REFUGIO, ROLE_USER } from '@/types/api';

export function AppHeader() {
  const { user, logout, hasRole } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const isUser = hasRole(ROLE_USER);
  const isVetOrAdmin = hasRole(ROLE_REFUGIO) || hasRole(ROLE_ADMIN);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="flex h-14 items-center justify-between border-b border-crema-200 bg-white px-4 shadow-sm">
      <Link to="/mapa" className="flex items-center gap-2">
        <span className="text-xl font-extrabold text-terracota-500">Sanos y Salvos</span>
        <span className="hidden text-sm font-semibold text-verde-400 sm:inline">🐾</span>
      </Link>

      <div className="relative" ref={ref}>
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex items-center gap-2 rounded-xl px-3 py-1.5 font-semibold text-carbon hover:bg-crema-100"
          aria-label="Menú de usuario"
        >
          <User size={18} className="text-terracota-500" />
          <span className="hidden sm:inline">{user?.username}</span>
          <ChevronDown size={14} />
        </button>

        {open && (
          <div className="absolute right-0 top-11 z-[2000] min-w-[200px] rounded-xl bg-white py-1 shadow-lg ring-1 ring-black/10">
            {isUser && (
              <Link
                to="/mi-perfil"
                className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-carbon hover:bg-crema-100"
                onClick={() => setOpen(false)}
              >
                <User size={15} />
                Mi perfil
              </Link>
            )}

            {isVetOrAdmin && (
              <Link
                to={hasRole(ROLE_ADMIN) ? '/admin/solicitudes' : '/registrar-veterinaria'}
                className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-carbon hover:bg-crema-100"
                onClick={() => setOpen(false)}
              >
                <Stethoscope size={15} />
                {hasRole(ROLE_REFUGIO) ? 'Actualizar veterinaria' : 'Solicitudes veterinaria'}
              </Link>
            )}

            <Link
              to="/adopcion"
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-carbon hover:bg-crema-100"
              onClick={() => setOpen(false)}
            >
              <PawPrint size={15} />
              Mascotas en adopción
            </Link>

            <div className="my-1 border-t border-gray-100" />

            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-2 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
            >
              <LogOut size={15} />
              Cerrar sesión
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
