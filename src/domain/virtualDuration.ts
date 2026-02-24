import type { Segment } from '../types/video.types';

export const virtualDuration = (segments: Segment[]): number => {
  const last = segments[segments.length - 1];
  return last ? last.virtualEnd : 0;
};
