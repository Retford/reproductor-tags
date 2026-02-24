import type { LayoutTag } from '../types/video.types';

export const countLanes = (layoutTags: LayoutTag[]): number => {
  if (layoutTags.length === 0) return 1;
  return Math.max(...layoutTags.map((t) => t.lane)) + 1;
};
