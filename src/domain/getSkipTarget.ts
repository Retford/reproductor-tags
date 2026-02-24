import type { TrashTag } from '../types/video.types';

export const getSkipTarget = (
  realTime: number,
  trashTags: TrashTag[],
): number | null => {
  for (const t of trashTags) {
    if (realTime >= t.start && realTime < t.end) return t.end;
  }
  return null;
};
