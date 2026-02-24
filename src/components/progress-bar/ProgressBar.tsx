import { useRef } from 'react';
import { videoTags } from '../../data/videoData';
import { realToVirtual } from '../../domain/realToVirtual';
import { computeTrashGaps } from '../../utils/computeTrashGaps';
import { PlaybackHead } from './ui/PlaybackHead';
import { PlayedTrack } from './ui/PlayedTrack';
import { TagMarker } from './ui/TagMarker';
import { TagRegion } from './ui/TagRegion';
import { TrashZone } from './ui/TrashZone';

import type { Segment } from '../../types/video.types';

interface ProgressBarProps {
  virtualTime: number;
  virtualDuration: number;
  segments: Segment[];
  activeTagIdx: number | null;
  onSeek: (virtualTime: number) => void;
}

export const ProgressBar = ({
  virtualTime,
  virtualDuration,
  segments,
  activeTagIdx,
  onSeek,
}: ProgressBarProps) => {
  const barRef = useRef<HTMLDivElement>(null);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!barRef.current || !virtualDuration) return;
    const rect = barRef.current.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    onSeek(Math.max(0, Math.min(virtualDuration, ratio * virtualDuration)));
  };

  const trashGaps = computeTrashGaps(segments, virtualDuration);

  return (
    <div className='px-5 pb-1 bg-[#0c0c13]'>
      <div
        ref={barRef}
        onClick={handleClick}
        role='slider'
        aria-valuemin={0}
        aria-valuemax={virtualDuration}
        aria-valuenow={Math.round(virtualTime)}
        aria-label='Progreso del video'
        className='relative h-10 rounded-lg overflow-hidden bg-[#111119] border border-white/5 cursor-pointer select-none hover:ring-1 hover:ring-[#c8f135]/20 transition-shadow duration-200'
      >
        <PlayedTrack
          virtualTime={virtualTime}
          virtualDuration={virtualDuration}
        />

        {videoTags.map((tag, i) => (
          <TagRegion
            key={tag.id}
            tag={tag}
            segments={segments}
            virtualDuration={virtualDuration}
            isActive={activeTagIdx === i}
          />
        ))}

        {trashGaps.map((gap, i) => (
          <TrashZone key={i} leftPct={gap.leftPct} widthPct={gap.widthPct} />
        ))}

        {videoTags.map((tag) => {
          const inSegment = segments.find(
            (s) => tag.start >= s.realStart && tag.start <= s.realEnd,
          );
          if (!inSegment) return null;
          const vStart = realToVirtual(tag.start, segments);
          return (
            <TagMarker
              key={`mk-${tag.id}`}
              virtualStart={vStart}
              virtualDuration={virtualDuration}
            />
          );
        })}

        <PlaybackHead
          virtualTime={virtualTime}
          virtualDuration={virtualDuration}
        />
      </div>

      <div className='flex gap-4 mt-2 text-[10px] text-white/25 font-mono'>
        <span className='flex items-center gap-1'>
          <span className='inline-block w-3 h-2 rounded-sm bg-[#c8f135]/20 border border-[#c8f135]/30' />
          Capítulo
        </span>
        <span className='flex items-center gap-1'>
          <span className='inline-block w-1 h-3 bg-red-500/60 border border-red-500/50' />
          Corte oculto
        </span>
      </div>
    </div>
  );
};
