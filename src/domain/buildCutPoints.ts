import type { Segment, VideoTag } from '../types/video.types';
import { realToVirtual } from './realToVirtual';

export const buildCutPoints = (
  videoTags: VideoTag[],
  segments: Segment[],
): number[] => {
  const rawTimes = new Set<number>();

  for (const tag of videoTags) {
    rawTimes.add(tag.start);
    rawTimes.add(tag.end);
  }
  for (const seg of segments) {
    rawTimes.add(seg.realStart);
  }

  const virtualPoints: number[] = [];
  for (const realT of rawTimes) {
    const inSegment = segments.some(
      (seg) => realT >= seg.realStart && realT <= seg.realEnd,
    );
    if (inSegment) {
      virtualPoints.push(realToVirtual(realT, segments));
    }
  }

  virtualPoints.push(0);
  return [...new Set(virtualPoints)].sort((a, b) => a - b);
};
