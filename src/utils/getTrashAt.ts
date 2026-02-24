import { trashTags } from '../data/videoData';
import type { TrashTag } from '../types/video.types';

export const getTrashAt = (time: number): TrashTag | null => {
  return trashTags.find((t) => time >= t.start && time < t.end) ?? null;
};
