import type { LayoutTag, Segment, VideoTag } from '../types/video.types';
import { realToVirtual } from './realToVirtual';

export const buildLayoutTags = (
  videoTags: VideoTag[],
  segments: Segment[],
): LayoutTag[] => {
  if (segments.length === 0) return [];

  const result: LayoutTag[] = [];
  const laneEnds: number[] = [];

  for (let i = 0; i < videoTags.length; i++) {
    const tag = videoTags[i];
    const vStart = realToVirtual(tag.start, segments);
    const vEnd = realToVirtual(tag.end, segments);

    if (vEnd <= vStart) continue;

    let assignedLane = -1;
    for (let lane = 0; lane < laneEnds.length; lane++) {
      if (laneEnds[lane] <= vStart) {
        assignedLane = lane;
        break;
      }
    }
    if (assignedLane === -1) {
      assignedLane = laneEnds.length;
      laneEnds.push(0);
    }
    laneEnds[assignedLane] = vEnd;

    result.push({
      tagIdx: i,
      virtualStart: vStart,
      virtualEnd: vEnd,
      lane: assignedLane,
    });
  }

  return result;
};
