import { useState } from 'react';
import { Check, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { AppHeader } from '@/components/Layout/AppHeader';
import { AppFooter } from '@/components/Layout/AppFooter';
import { useAllVetRequests, useApproveVetRequest, useRejectVetRequest } from '@/features/user-profile/hooks/useVetRequest';
import { parseProblemDetails } from '@/lib/parseProblemDetails';
import type { VetRequest } from '@/api/vetRequest.api';

const statusConfig = {
  PENDING:  { label: 'Pendiente',  className: 'bg-amber-50 text-amber-700' },
  APPROVED: { label: 'Aprobada',   className: 'bg-green-50 text-green-700' },
  REJECTED: { label: 'Rechazada',  className: 'bg-red-50 text-red-600' },
} as const;

function RequestCard({ request }: { request: VetRequest }) {
  const [rejectOpen, setRejectOpen] = useState(false);
  const [notes, setNotes] = useState('');
  const approve = useApproveVetRequest();
  const reject = useRejectVetRequest();

  const handleApprove = async () => {
    try {
      await approve.mutateAsync(request.id);
      toast.success(`Solicitud de "${request.clinicName}" aprobada`);
    } catch (err) {
      toast.error(parseProblemDetails(err).detail);
    }
  };

  const handleReject = async () => {
    try {
      await reject.mutateAsync({ id: request.id, notes: notes.trim() || undefined });
      toast.success(`Solicitud de "${request.clinicName}" rechazada`);
      setRejectOpen(false);
      setNotes('');
    } catch (err) {
      toast.error(parseProblemDetails(err).detail);
    }
  };

  const cfg = statusConfig[request.status];
  const isPending = approve.isPending || reject.isPending;

  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-extrabold text-carbon">{request.clinicName}</p>
          <p className="text-xs text-gray-400">{new Date(request.createdAt).toLocaleDateString('es-CL')}</p>
        </div>
        <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${cfg.className}`}>
          {cfg.label}
        </span>
      </div>

      <div className="flex flex-col gap-0.5 text-sm text-gray-600">
        {request.address && <p>📍 {request.address}</p>}
        {request.phone   && <p>📞 {request.phone}</p>}
        {request.rutClinica && <p>🪪 {request.rutClinica}</p>}
        {request.notes   && <p className="text-xs text-red-500">Motivo rechazo: {request.notes}</p>}
      </div>

      {request.status === 'PENDING' && (
        <>
          {!rejectOpen ? (
            <div className="flex gap-2">
              <button
                onClick={() => void handleApprove()}
                disabled={isPending}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-verde-400 px-3 py-2 text-sm font-semibold text-white hover:bg-verde-500 disabled:opacity-60"
              >
                <Check size={15} /> Aprobar
              </button>
              <button
                onClick={() => setRejectOpen(true)}
                disabled={isPending}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-red-100 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-200 disabled:opacity-60"
              >
                <X size={15} /> Rechazar
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Motivo del rechazo (opcional)"
                rows={2}
                className="input resize-none text-sm"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => void handleReject()}
                  disabled={isPending}
                  className="flex-1 rounded-xl bg-red-500 px-3 py-2 text-sm font-semibold text-white hover:bg-red-600 disabled:opacity-60"
                >
                  Confirmar rechazo
                </button>
                <button
                  onClick={() => { setRejectOpen(false); setNotes(''); }}
                  className="flex-1 rounded-xl border border-gray-200 px-3 py-2 text-sm font-semibold text-carbon hover:bg-crema-100"
                >
                  Cancelar
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export function AdminVetRequestsPage() {
  const { data: requests, isLoading } = useAllVetRequests();

  const pending  = requests?.filter(r => r.status === 'PENDING')  ?? [];
  const resolved = requests?.filter(r => r.status !== 'PENDING') ?? [];

  return (
    <div className="min-h-screen bg-crema-50">
      <AppHeader />
      <main className="mx-auto max-w-2xl px-4 py-10">
        <h1 className="mb-8 text-2xl font-extrabold text-carbon">Solicitudes de veterinaria</h1>

        {isLoading && (
          <div className="flex justify-center py-12">
            <div className="h-7 w-7 animate-spin rounded-full border-4 border-terracota-500 border-t-transparent" />
          </div>
        )}

        {!isLoading && requests?.length === 0 && (
          <p className="text-center text-gray-400">No hay solicitudes aún.</p>
        )}

        {pending.length > 0 && (
          <section className="mb-8">
            <h2 className="mb-4 text-lg font-extrabold text-carbon">Pendientes ({pending.length})</h2>
            <div className="flex flex-col gap-4">
              {pending.map(r => <RequestCard key={r.id} request={r} />)}
            </div>
          </section>
        )}

        {resolved.length > 0 && (
          <section>
            <h2 className="mb-4 text-lg font-extrabold text-carbon">Historial</h2>
            <div className="flex flex-col gap-4">
              {resolved.map(r => <RequestCard key={r.id} request={r} />)}
            </div>
          </section>
        )}
      </main>
      <AppFooter />
    </div>
  );
}
