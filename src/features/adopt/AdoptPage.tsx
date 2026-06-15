import { useState } from 'react';
import { Plus, Phone, MapPin, Building2, User, ChevronDown, ChevronUp } from 'lucide-react';
import { AppHeader } from '@/components/Layout/AppHeader';
import { AppFooter } from '@/components/Layout/AppFooter';
import { PetDecorations } from '@/components/ui/PetDecorations';
import { useAdoptablePetsEnriched } from './hooks/usePublications';
import { OfferAdoptionModal } from './components/OfferAdoptionModal';
import type { AdoptablePetEnriched, CaretakerInfo, PetType } from '@/types/api';

const PET_EMOJI: Record<PetType, string> = { DOG: '🐕', CAT: '🐈', OTHER: '🐾' };

function CaretakerCard({ caretaker }: { caretaker: CaretakerInfo }) {
  const isVet = caretaker.type === 'VET';
  return (
    <div className="mt-3 animate-fade-in rounded-xl border border-crema-200 bg-crema-50 p-3">
      <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-gray-500">
        {isVet ? <Building2 size={13} /> : <User size={13} />}
        {isVet ? 'Veterinaria' : 'Particular'}
      </div>
      {caretaker.name && (
        <p className="font-semibold text-carbon">{caretaker.name}</p>
      )}
      {caretaker.phone && (
        <div className="mt-1 flex items-center gap-1.5 text-sm text-gray-600">
          <Phone size={13} className="shrink-0 text-verde-500" />
          <a href={`tel:${caretaker.phone}`} className="hover:underline">
            {caretaker.phone}
          </a>
        </div>
      )}
      {caretaker.address && (
        <div className="mt-1 flex items-center gap-1.5 text-sm text-gray-600">
          <MapPin size={13} className="shrink-0 text-terracota-400" />
          <span>{caretaker.address}</span>
        </div>
      )}
      {!caretaker.name && !caretaker.phone && !caretaker.address && (
        <p className="text-sm text-gray-400">Sin datos de contacto</p>
      )}
    </div>
  );
}

function AdoptableCard({ pet, index }: { pet: AdoptablePetEnriched; index: number }) {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div
      className="card flex flex-col gap-0 overflow-hidden p-0 animate-fade-in-up transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
      style={{ animationDelay: `${index * 0.07}s` }}
    >
      <div className="flex gap-4 p-4">
        {pet.imageUrl ? (
          <img
            src={pet.imageUrl}
            alt={pet.name}
            className="h-24 w-24 flex-shrink-0 rounded-xl object-cover"
          />
        ) : (
          <div className="flex h-24 w-24 flex-shrink-0 items-center justify-center rounded-xl bg-crema-100 text-4xl">
            {PET_EMOJI[pet.type]}
          </div>
        )}

        <div className="flex flex-1 flex-col gap-1">
          <div className="flex items-start justify-between gap-2">
            <span className="font-extrabold text-carbon">{pet.name}</span>
            <span className="shrink-0 rounded-full bg-verde-100 px-2 py-0.5 text-xs font-semibold text-verde-600">
              {PET_EMOJI[pet.type]} {pet.type}
            </span>
          </div>

          {pet.age !== undefined && (
            <span className="text-xs text-gray-500">
              {pet.age} año{pet.age !== 1 ? 's' : ''}
            </span>
          )}

          {pet.breed && (
            <span className="text-xs font-semibold text-gray-500">🐾 {pet.breed}</span>
          )}

          {pet.description && (
            <p className="line-clamp-3 text-sm text-gray-600">{pet.description}</p>
          )}
        </div>
      </div>

      <div className="border-t border-crema-100 px-4 pb-4">
        {contactOpen && pet.caretaker && (
          <CaretakerCard caretaker={pet.caretaker} />
        )}
        {contactOpen && !pet.caretaker && (
          <p className="mt-3 animate-fade-in text-sm text-gray-400">No hay información de contacto disponible.</p>
        )}

        <button
          onClick={() => setContactOpen((o) => !o)}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-terracota-500 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-terracota-600 active:scale-95"
        >
          {contactOpen ? (
            <>
              <ChevronUp size={15} />
              Ocultar contacto
            </>
          ) : (
            <>
              Adoptame
              <ChevronDown size={15} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export function AdoptPage() {
  const { data: pets, isLoading, isError } = useAdoptablePetsEnriched();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="relative flex min-h-screen flex-col bg-crema-50">
      <PetDecorations />
      <AppHeader />

      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8">
        <div className="mb-6 flex animate-fade-in-up items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-carbon">Mascotas en adopción</h1>
            <p className="text-sm text-gray-500">Mascotas disponibles de toda la comunidad</p>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="btn-primary flex items-center gap-2 transition-transform duration-150 hover:scale-105 active:scale-95"
          >
            <Plus size={16} />
            Publicar
          </button>
        </div>

        {isLoading && (
          <div className="flex justify-center py-16">
            <span className="h-8 w-8 animate-spin rounded-full border-4 border-terracota-500 border-t-transparent" />
          </div>
        )}

        {isError && (
          <p className="animate-fade-in text-center text-sm text-red-500">
            No se pudieron cargar las mascotas.
          </p>
        )}

        {!isLoading && !isError && pets?.length === 0 && (
          <div className="flex animate-fade-in flex-col items-center gap-3 py-16 text-center text-gray-400">
            <span className="animate-bounce-soft text-5xl">🐾</span>
            <p className="font-semibold">No hay mascotas en adopción por ahora.</p>
            <p className="text-sm">¡Sé el primero en publicar una!</p>
          </div>
        )}

        <div className="flex flex-col gap-4">
          {pets?.map((pet, i) => (
            <AdoptableCard key={pet.id} pet={pet} index={i} />
          ))}
        </div>
      </main>

      {modalOpen && <OfferAdoptionModal onClose={() => setModalOpen(false)} />}

      <AppFooter />
    </div>
  );
}
