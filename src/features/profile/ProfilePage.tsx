import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '@/auth/useAuth';
import { UserCard } from './components/UserCard';
import { PetList } from './components/PetList';
import { MyVetCard } from './components/MyVetCard';
import { AppFooter } from '@/components/Layout/AppFooter';

export function ProfilePage() {
  const { logout } = useAuth();

  return (
    <div className="min-h-screen bg-crema-50">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-crema-200 bg-white px-4 py-3 shadow-sm">
        <Link
          to="/mapa"
          className="flex items-center gap-1 rounded-xl px-3 py-1.5 text-sm font-semibold text-carbon hover:bg-crema-100"
        >
          <ArrowLeft size={16} /> Volver al mapa
        </Link>
        <span className="text-lg font-extrabold text-terracota-500">Sanos y Salvos 🐾</span>
        <button
          onClick={logout}
          className="rounded-xl px-3 py-1.5 text-sm font-semibold text-red-600 hover:bg-red-50"
        >
          Cerrar sesión
        </button>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-8">
        <h1 className="mb-6 text-2xl font-extrabold text-carbon">Mi perfil</h1>

        <div className="flex flex-col gap-8">
          {/* Sección 1: Mi cuenta */}
          <section>
            <h2 className="mb-4 text-xl font-extrabold text-carbon">Mi cuenta</h2>
            <UserCard />
          </section>

          {/* Sección 2: Mis mascotas */}
          <PetList />

          {/* Sección 3: Mi veterinaria */}
          <MyVetCard />
        </div>
      </main>
      <AppFooter />
    </div>
  );
}
