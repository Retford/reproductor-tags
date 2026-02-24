import type { Segment, TrashTag } from '../types/video.types';

export const buildSegments = (
  realDuration: number,
  trashTags: TrashTag[],
): Segment[] => {
  if (realDuration <= 0) return [];

  const sorted = [...trashTags].sort((a, b) => a.start - b.start);
  const merged: TrashTag[] = [];
  for (const t of sorted) {
    const last = merged[merged.length - 1];
    if (last && t.start <= last.end) {
      last.end = Math.max(last.end, t.end);
    } else {
      merged.push({ ...t });
    }
  }

  const segments: Segment[] = [];
  let virtualCursor = 0;
  let realCursor = 0;

  for (const trash of merged) {
    const start = Math.max(realCursor, 0);
    const end = Math.min(trash.start, realDuration);
    if (end > start) {
      const len = end - start;
      segments.push({
        realStart: start,
        realEnd: end,
        virtualStart: virtualCursor,
        virtualEnd: virtualCursor + len,
      });
      virtualCursor += len;
    }
    realCursor = trash.end;
  }

  if (realCursor < realDuration) {
    const len = realDuration - realCursor;
    segments.push({
      realStart: realCursor,
      realEnd: realDuration,
      virtualStart: virtualCursor,
      virtualEnd: virtualCursor + len,
    });
  }

  return segments;
};
