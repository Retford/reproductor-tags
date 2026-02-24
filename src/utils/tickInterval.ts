export const tickInterval = (duration: number): number => {
  if (duration <= 60) return 5;
  if (duration <= 180) return 10;
  if (duration <= 600) return 30;
  return 60;
};
