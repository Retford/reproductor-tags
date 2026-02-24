import type { Segment } from '../types/video.types';

export const virtualToReal = (
  virtualTime: number,
  segments: Segment[],
): number => {
  for (const seg of segments) {
    if (virtualTime <= seg.virtualEnd) {
      const clamped = Math.max(virtualTime, seg.virtualStart);
      return seg.realStart + (clamped - seg.virtualStart);
    }
  }
  const last = segments[segments.length - 1];
  return last ? last.realEnd : 0;
};
