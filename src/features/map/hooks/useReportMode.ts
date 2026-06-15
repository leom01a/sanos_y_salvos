import { useState, useCallback } from 'react';

type ReportState = 'idle' | 'selecting' | 'reporting';

interface SelectedCoords {
  lat: number;
  lng: number;
}

export function useReportMode() {
  const [state, setState] = useState<ReportState>('idle');
  const [coords, setCoords] = useState<SelectedCoords | null>(null);

  const startSelecting = useCallback(() => setState('selecting'), []);

  const cancelSelecting = useCallback(() => {
    setState('idle');
    setCoords(null);
  }, []);

  const selectCoords = useCallback((lat: number, lng: number) => {
    setCoords({ lat, lng });
    setState('reporting');
  }, []);

  const closeModal = useCallback(() => {
    setState('idle');
    setCoords(null);
  }, []);

  return {
    state,
    coords,
    isSelecting: state === 'selecting',
    isReporting: state === 'reporting',
    isIdle: state === 'idle',
    startSelecting,
    cancelSelecting,
    selectCoords,
    closeModal,
  };
}
