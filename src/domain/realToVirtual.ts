import type { Segment } from '../types/video.types';
import { virtualDuration } from './virtualDuration';

export const realToVirtual = (
  realTime: number,
  segments: Segment[],
): number => {
  for (const seg of segments) {
    if (realTime <= seg.realEnd) {
      const clamped = Math.max(realTime, seg.realStart);
      return seg.virtualStart + (clamped - seg.realStart);
    }
  }
  return virtualDuration(segments);
};
