import { useCallback, useEffect } from 'react';
import { nextCutPoint } from '../domain/nextCutPoint';
import { prevCutPoint } from '../domain/prevCutPoint';

interface UseKeyboardNavProps {
  virtualTime: number;
  cutPoints: number[];
  seekVirtual: (vt: number) => void;
  togglePlay: () => void;
}

export function useKeyboardNav({
  virtualTime,
  cutPoints,
  seekVirtual,
  togglePlay,
}: UseKeyboardNavProps): void {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;

      if (e.key === ' ') {
        e.preventDefault();
        togglePlay();
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = nextCutPoint(virtualTime, cutPoints);
        if (next !== null) seekVirtual(next);
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = prevCutPoint(virtualTime, cutPoints);
        if (prev !== null) seekVirtual(prev);
        else seekVirtual(0);
      }
    },
    [virtualTime, cutPoints, seekVirtual, togglePlay],
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}
