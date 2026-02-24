import type { VideoTag } from '../types/video.types';

export const findActiveTagIndex = (
  realTime: number,
  videoTags: VideoTag[],
): number => {
  let idx = -1;
  for (let i = videoTags.length - 1; i >= 0; i--) {
    if (realTime >= videoTags[i].start && realTime < videoTags[i].end) {
      idx = i;
      break;
    }
  }
  return idx;
};
