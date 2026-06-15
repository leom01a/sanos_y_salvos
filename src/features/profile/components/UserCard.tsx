import { useAuth } from '@/auth/useAuth';
import { ROLE_ADMIN, ROLE_USER, ROLE_REFUGIO } from '@/types/api';
import { User } from 'lucide-react';

const roleLabel: Record<number, string> = {
  [ROLE_ADMIN]: 'Admin',
  [ROLE_USER]: 'Usuario',
  [ROLE_REFUGIO]: 'Refugio',
};

export function UserCard() {
  const { user } = useAuth();

  return (
    <div className="card">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-terracota-100">
          <User size={22} className="text-terracota-500" />
        </div>
        <div>
          <p className="text-lg font-extrabold text-carbon">{user?.username}</p>
          <p className="text-sm text-gray-500">{user?.email}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {(user?.roles ?? []).map((roleId) => (
          <span
            key={roleId}
            className="rounded-full bg-terracota-100 px-3 py-1 text-xs font-bold text-terracota-600"
          >
            {roleLabel[roleId] ?? `Rol ${roleId}`}
          </span>
        ))}
      </div>
    </div>
  );
}
