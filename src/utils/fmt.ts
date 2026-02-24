export const fmt = (s: number): string => {
  if (!s || isNaN(s)) return '0:00';

  const m = Math.floor(s / 60);
  const ss = Math.floor(s % 60);
  return m > 0 ? `${m}:${ss.toString().padStart(2, '0')}` : `${ss}s`;
};
