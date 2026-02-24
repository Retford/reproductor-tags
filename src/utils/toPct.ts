export const toPct = (val: number, duration: number): string => {
  if (!duration) return '0%';
  return `${((val / duration) * 100).toFixed(4)}%`;
};
