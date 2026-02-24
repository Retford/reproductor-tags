import { videoTags } from '../data/videoData';

export const findActiveTagIdx = (time: number): number => {
  let idx = -1;
  for (let i = videoTags.length - 1; i >= 0; i--) {
    if (time >= videoTags[i].start && time < videoTags[i].end) {
      idx = i;
      break;
    }
  }
  return idx;
};
