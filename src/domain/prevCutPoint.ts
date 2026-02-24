export const prevCutPoint = (
  virtualTime: number,
  cutPoints: number[],
): number | null => {
  let prev: number | null = null;
  for (const p of cutPoints) {
    if (p < virtualTime - 0.1) prev = p;
  }
  return prev;
};
