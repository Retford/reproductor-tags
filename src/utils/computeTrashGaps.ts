import type { Segment } from '../types/video.types';

export const computeTrashGaps = (
  segments: Segment[],
  virtualDuration: number,
): Array<{ leftPct: string; widthPct: string }> => {
  const gaps: Array<{ leftPct: string; widthPct: string }> = [];
  for (let i = 0; i < segments.length - 1; i++) {
    const gapVirtualStart = segments[i].virtualEnd;
    const gapVirtualEnd = segments[i + 1].virtualStart;
    const leftPct = `${((gapVirtualStart / virtualDuration) * 100).toFixed(4)}%`;
    const widthPct = '3px';
    if (gapVirtualEnd > gapVirtualStart) {
      gaps.push({ leftPct, widthPct });
    }
  }
  return gaps;
};
