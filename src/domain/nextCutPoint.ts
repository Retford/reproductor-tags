export const nextCutPoint = (
  virtualTime: number,
  cutPoints: number[],
): number | null => {
  const next = cutPoints.find((p) => p > virtualTime + 0.1);
  return next ?? null;
};
