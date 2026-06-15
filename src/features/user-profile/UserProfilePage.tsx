import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Pencil, UserCircle2 } from 'lucide-react';
import { AppFooter } from '@/components/Layout/AppFooter';
import { AppHeader } from '@/components/Layout/AppHeader';
import { PetDecorations } from '@/components/ui/PetDecorations';
import toast from 'react-hot-toast';
import { useAuth } from '@/auth/useAuth';
import { useMyPets, useMarkFound, useDeletePet } from '@/features/profile/hooks/useMyPets';
import { useUserProfile, useUpdateUserProfile } from './hooks/useUserProfile';
import { useMyVetRequest } from './hooks/useVetRequest';
import { VetRequestModal } from './components/VetRequestModal';
import { EditPetModal } from '@/features/profile/components/EditPetModal';
import { parseProblemDetails } from '@/lib/parseProblemDetails';
import type { PetDto } from '@/types/api';
import type { UserProfile } from '@/api/userProfile.api';
import { ROLE_ADMIN } from '@/types/api';

const typeEmoji: Record<string, string> = { DOG: '🐕', CAT: '🐈', OTHER: '🐾' };

// ─── Personal data form ────────────────────────────────────────────────────

const profileSchema = z.object({
  firstName: z.string().min(1, 'Requerido').max(100),
  lastName: z.string().min(1, 'Requerido').max(100),
  address: z.string().max(255).optional(),
  phoneNumber: z.string().max(30).optional(),
});
type ProfileFormValues = z.infer<typeof profileSchema>;

function ProfileForm({ existing }: { existing: UserProfile }) {
  const { mutateAsync: updateProfile, isPending } = useUpdateUserProfile();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: existing.firstName,
      lastName: existing.lastName,
      address: existing.address ?? '',
      phoneNumber: existing.phoneNumber ?? '',
    },
  });

  const onSubmit = async (data: ProfileFormValues) => {
    try {
      await updateProfile(data);
      toast.success('Datos actualizados');
    } catch (err) {
      const { detail } = parseProblemDetails(err);
      toast.error(detail);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card flex flex-col gap-4">
      <div className="flex gap-3">
        <div className="flex-1">
          <label className="label">Nombre</label>
          <input className="input" placeholder="Ej: Juan" {...register('firstName')} />
          {errors.firstName && <p className="mt-1 text-xs text-red-500">{errors.firstName.message}</p>}
        </div>
        <div className="flex-1">
          <label className="label">Apellido</label>
          <input className="input" placeholder="Ej: Pérez" {...register('lastName')} />
          {errors.lastName && <p className="mt-1 text-xs text-red-500">{errors.lastName.message}</p>}
        </div>
      </div>

      <div>
        <label className="label">Dirección</label>
        <input className="input" placeholder="Ej: Av. Providencia 1234" {...register('address')} />
      </div>

      <div>
        <label className="label">Teléfono</label>
        <input className="input" placeholder="Ej: +56 9 1234 5678" {...register('phoneNumber')} />
      </div>

      <button type="submit" disabled={isPending} className="btn-primary transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]">
        {isPending ? (
          <span className="flex items-center justify-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Actualizando...
          </span>
        ) : (
          'Actualizar datos'
        )}
      </button>
    </form>
  );
}

function PersonalDataSection() {
  const { data: profile, isLoading, error } = useUserProfile();

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <div className="h-7 w-7 animate-spin rounded-full border-4 border-terracota-500 border-t-transparent" />
      </div>
    );
  }

  if (error || !profile) {
    return <p className="text-sm text-red-500">Error al cargar los datos del perfil.</p>;
  }

  return <ProfileForm existing={profile} />;
}

// ─── Vet request section ───────────────────────────────────────────────────

const statusConfig = {
  PENDING: { label: 'En revisión', className: 'bg-amber-50 text-amber-700' },
  APPROVED: { label: 'Aprobada', className: 'bg-green-50 text-green-700' },
  REJECTED: { label: 'Rechazada', className: 'bg-red-50 text-red-600' },
} as const;

function VetRequestSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const { data: request, isLoading } = useMyVetRequest();

  if (isLoading) return null;

  if (!request) {
    return (
      <div className="card flex flex-col gap-3">
        <p className="text-sm text-gray-500">
          ¿Representas una clínica veterinaria? Solicita acceso al panel de veterinaria.
        </p>
        <button onClick={() => setModalOpen(true)} className="btn-secondary w-full transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]">
          Solicitar acceso como veterinaria
        </button>
        {modalOpen && <VetRequestModal onClose={() => setModalOpen(false)} />}
      </div>
    );
  }

  const cfg = statusConfig[request.status];

  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <p className="font-semibold text-carbon">{request.clinicName}</p>
        <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${cfg.className}`}>
          {cfg.label}
        </span>
      </div>

      {request.status === 'PENDING' && (
        <p className="text-xs text-gray-400">
          Tu solicitud está siendo revisada. Te notificaremos por email cuando esté lista.
        </p>
      )}

      {request.status === 'APPROVED' && (
        <>
          <p className="text-xs text-gray-400">Tu clínica tiene acceso al panel de veterinaria.</p>
          <button onClick={() => setModalOpen(true)} className="btn-secondary text-sm transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]">
            Actualizar datos de la veterinaria
          </button>
          {modalOpen && (
            <VetRequestModal
              onClose={() => setModalOpen(false)}
              mode="update"
              initialData={{
                clinicName: request.clinicName,
                address: request.address,
                phone: request.phone,
                rutClinica: request.rutClinica,
              }}
            />
          )}
        </>
      )}

      {request.status === 'REJECTED' && (
        <>
          {request.notes && (
            <p className="text-xs text-gray-500">Motivo: {request.notes}</p>
          )}
          <button onClick={() => setModalOpen(true)} className="btn-secondary text-sm transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]">
            Enviar nueva solicitud
          </button>
          {modalOpen && <VetRequestModal onClose={() => setModalOpen(false)} />}
        </>
      )}
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────

export function UserProfilePage() {
  const { user, hasRole } = useAuth();
  const { data: pets, isLoading: petsLoading } = useMyPets();

  return (
    <div className="relative min-h-screen bg-crema-50">
      <PetDecorations />
      <AppHeader />

      <main className="mx-auto max-w-2xl px-4 py-10">
        {/* Avatar + username */}
        <div className="mb-8 flex animate-scale-in flex-col items-center gap-3">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-terracota-100 shadow-md transition-transform duration-300 hover:scale-105">
            <UserCircle2 size={60} className="text-terracota-400" strokeWidth={1.2} />
          </div>
          <h1 className="text-2xl font-extrabold text-carbon">{user?.username}</h1>
        </div>

        <div className="flex flex-col gap-8">
          {/* Personal data */}
          <section
            className="animate-fade-in-up"
            style={{ animationDelay: '0.1s' }}
          >
            <h2 className="mb-4 text-lg font-extrabold text-carbon">Mis datos personales</h2>
            <PersonalDataSection />
          </section>

          {/* Vet request — hidden only for admins */}
          {!hasRole(ROLE_ADMIN) && (
            <section
              className="animate-fade-in-up"
              style={{ animationDelay: '0.2s' }}
            >
              <h2 className="mb-4 text-lg font-extrabold text-carbon">Acceso veterinaria</h2>
              <VetRequestSection />
            </section>
          )}

          {/* Pets */}
          <section
            className="animate-fade-in-up"
            style={{ animationDelay: '0.3s' }}
          >
            <h2 className="mb-4 text-lg font-extrabold text-carbon">Mis mascotas</h2>

            {petsLoading && (
              <div className="flex justify-center py-8">
                <div className="h-7 w-7 animate-spin rounded-full border-4 border-terracota-500 border-t-transparent" />
              </div>
            )}

            {!petsLoading && pets?.length === 0 && (
              <p className="animate-fade-in text-sm text-gray-400">Aún no tienes mascotas registradas.</p>
            )}

            <div className="flex flex-col gap-4">
              {pets?.map((pet, i) => <PetRow key={pet.id} pet={pet} index={i} />)}
            </div>
          </section>
        </div>
      </main>

      <AppFooter />
    </div>
  );
}

// ─── Pet row ───────────────────────────────────────────────────────────────

function PetRow({ pet, index }: { pet: PetDto; index: number }) {
  const [editOpen, setEditOpen] = useState(false);
  const markFound = useMarkFound(pet.id);
  const deletePet = useDeletePet(pet.id);
  const isPending = markFound.isPending || deletePet.isPending;

  const handleAction = async () => {
    try {
      if (pet.lost) {
        await markFound.mutateAsync();
        toast.success(`${pet.name} marcada como encontrada 🎉`);
      } else {
        await deletePet.mutateAsync();
        toast.success(`${pet.name} marcada como adoptada`);
      }
    } catch {
      toast.error('No se pudo actualizar el estado');
    }
  };

  return (
    <div
      className="card flex flex-col gap-4 animate-fade-in-up transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
      style={{ animationDelay: `${0.35 + index * 0.08}s` }}
    >
      <div className="flex items-center gap-4">
        {pet.imageUrl ? (
          <img
            src={pet.imageUrl}
            alt={pet.name}
            className="h-16 w-16 flex-shrink-0 rounded-xl object-cover shadow-sm"
          />
        ) : (
          <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl bg-crema-100 text-4xl">
            {typeEmoji[pet.type] ?? '🐾'}
          </div>
        )}

        <div className="flex-1">
          <p className="font-extrabold text-carbon">{pet.name}</p>
          <p className="text-xs text-gray-400">
            {typeEmoji[pet.type] ?? '🐾'} {pet.type} · {pet.age} año{pet.age !== 1 ? 's' : ''}
          </p>
          {pet.description && (
            <p className="mt-1 text-xs text-gray-500 line-clamp-2">{pet.description}</p>
          )}
        </div>

        {pet.lost && (
          <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-bold text-red-600">
            Perdida
          </span>
        )}
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setEditOpen(true)}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-gray-200 px-3 py-2 text-sm font-semibold text-carbon transition-colors hover:bg-crema-100 active:scale-95"
        >
          <Pencil size={14} />
          Actualizar
        </button>

        <button
          onClick={() => void handleAction()}
          disabled={isPending}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold transition-all duration-150 active:scale-95 disabled:opacity-60 ${
            pet.lost
              ? 'bg-verde-400 text-white hover:bg-verde-500'
              : 'bg-red-100 text-red-600 hover:bg-red-200'
          }`}
        >
          {isPending ? (
            <span className="h-4 w-4 animate-spin rounded-full border-current border-t-transparent" />
          ) : pet.lost ? (
            '✓ Marcar encontrada'
          ) : (
            'Adoptada'
          )}
        </button>
      </div>

      {editOpen && <EditPetModal pet={pet} onClose={() => setEditOpen(false)} />}
    </div>
  );
}
