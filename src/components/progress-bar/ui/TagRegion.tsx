import { toPct } from '../../../utils/toPct';

import type { Segment, VideoTag } from '../../../types/video.types';

interface TagRegionProps {
  tag: VideoTag;
  segments: Segment[];
  virtualDuration: number;
  isActive: boolean;
}

export const TagRegion = ({
  tag,
  segments,
  virtualDuration,
  isActive,
}: TagRegionProps) => {
  const regions: { vStart: number; vEnd: number }[] = [];

  for (const seg of segments) {
    const rStart = Math.max(tag.start, seg.realStart);
    const rEnd = Math.min(tag.end, seg.realEnd);
    if (rEnd <= rStart) continue;
    const vStart = seg.virtualStart + (rStart - seg.realStart);
    const vEnd = seg.virtualStart + (rEnd - seg.realStart);
    regions.push({ vStart, vEnd });
  }

  return (
    <>
      {regions.map((r, i) => (
        <div
          key={i}
          className={`absolute inset-y-0 border-x pointer-events-none transition-colors duration-200 ${
            isActive
              ? 'border-[#c8f135]/60 bg-[#c8f135]/10'
              : 'border-[#c8f135]/20 bg-[#c8f135]/4'
          }`}
          style={{
            left: toPct(r.vStart, virtualDuration),
            width: toPct(r.vEnd - r.vStart, virtualDuration),
          }}
        />
      ))}
    </>
  );
};
