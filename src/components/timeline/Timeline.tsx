import { useCallback, useRef } from 'react';
import { trashTags, videoTags } from '../../data/videoData';
import { countLanes } from '../../domain/countLanes';
import { realToVirtual } from '../../domain/realToVirtual';
import { TimelinePlaybackHead } from './TimelinePlaybackHead';
import { TimelineRuler } from './TimelineRuler';
import { TimelineTag } from './TimelineTag';
import { TimelineTrash } from './TimelineTrash';

import type { LayoutTag, Segment } from '../../types/video.types';

interface TimelineProps {
  virtualTime: number;
  virtualDuration: number;
  layoutTags: LayoutTag[];
  segments: Segment[];
  activeTagIdx: number | null;
  onSeek: (vt: number) => void;
}

const LANE_HEIGHT = 36;
const LANE_GAP = 4;
const LANE_STEP = LANE_HEIGHT + LANE_GAP;
const PX_PER_SECOND = 3;
const RULER_HEIGHT = 20;
const PADDING_V = 4;

export const Timeline = ({
  virtualTime,
  virtualDuration,
  layoutTags,
  segments,
  activeTagIdx,
  onSeek,
}: TimelineProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const numLanes = countLanes(layoutTags);
  const lanesHeight = numLanes * LANE_HEIGHT + (numLanes - 1) * LANE_GAP;
  const innerHeight = RULER_HEIGHT + lanesHeight + PADDING_V;
  const innerWidth = Math.max(virtualDuration * PX_PER_SECOND, 1);

  const handleBgClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if ((e.target as HTMLElement).closest('button')) return;
      if (!scrollRef.current) return;
      const rect = scrollRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left + scrollRef.current.scrollLeft;
      const vt = x / PX_PER_SECOND;
      onSeek(Math.max(0, Math.min(virtualDuration, vt)));
    },
    [virtualDuration, onSeek],
  );

  if (!virtualDuration) {
    return (
      <div className='w-full h-16 flex items-center justify-center text-white/20 text-xs font-mono'>
        Cargando línea de tiempo…
      </div>
    );
  }

  return (
    <div className='w-full flex flex-col gap-2'>
      {/* Header */}
      <div className='flex items-center justify-between'>
        <span className='text-[11px] text-white/30 font-mono uppercase tracking-widest'>
          Línea de tiempo
        </span>
        <div className='flex gap-1.5'>
          {Array.from({ length: numLanes }).map((_, i) => (
            <span
              key={i}
              className='text-[9px] font-mono text-white/30 px-1.5 py-0.5 bg-white/4 rounded border border-white/[0.07]'
            >
              Fila {i + 1}
            </span>
          ))}
        </div>
      </div>

      <div
        ref={scrollRef}
        className='w-full overflow-x-scroll overflow-y-hidden h-fit! rounded-lg border border-white/[0.07] bg-[#0d0d15] cursor-pointer'
        style={{ height: innerHeight }}
        onClick={handleBgClick}
      >
        <div
          className='relative'
          style={{ width: innerWidth, height: innerHeight }}
        >
          <div
            className='absolute top-0 left-0'
            style={{ width: innerWidth, height: RULER_HEIGHT }}
          >
            <TimelineRuler
              virtualDuration={virtualDuration}
              pxPerSecond={PX_PER_SECOND}
            />
          </div>

          {Array.from({ length: numLanes }).map((_, i) => (
            <div
              key={i}
              className='absolute left-0'
              style={{
                top: RULER_HEIGHT + i * LANE_STEP,
                width: innerWidth,
                height: LANE_HEIGHT,
                backgroundColor:
                  i % 2 === 0
                    ? 'rgba(255,255,255,0.015)'
                    : 'rgba(255,255,255,0.005)',
              }}
            />
          ))}

          {Array.from({ length: Math.floor(virtualDuration / 10) + 1 }).map(
            (_, i) => (
              <div
                key={i}
                className='absolute bg-white/4'
                style={{
                  left: i * 10 * PX_PER_SECOND,
                  top: RULER_HEIGHT,
                  width: 1,
                  height: lanesHeight,
                }}
              />
            ),
          )}

          {layoutTags.map((lt) => {
            const tag = videoTags[lt.tagIdx];
            const left = lt.virtualStart * PX_PER_SECOND;
            const width = Math.max(
              (lt.virtualEnd - lt.virtualStart) * PX_PER_SECOND,
              2,
            );
            const top = RULER_HEIGHT + lt.lane * LANE_STEP;

            return (
              <div
                key={lt.tagIdx}
                className='absolute'
                style={{ left, top, width, height: LANE_HEIGHT }}
              >
                <TimelineTag
                  tag={tag}
                  virtualStart={lt.virtualStart}
                  virtualEnd={lt.virtualEnd}
                  isActive={activeTagIdx === lt.tagIdx}
                  lane={lt.lane}
                  onClick={() => onSeek(lt.virtualStart)}
                />
              </div>
            );
          })}

          {trashTags.map((t) => {
            const vCut = realToVirtual(t.start, segments);
            return (
              <TimelineTrash
                key={t.id}
                left={vCut * PX_PER_SECOND}
                height={lanesHeight}
                top={RULER_HEIGHT}
              />
            );
          })}

          <TimelinePlaybackHead
            virtualTime={virtualTime}
            pxPerSecond={PX_PER_SECOND}
            top={RULER_HEIGHT}
            height={lanesHeight}
          />
        </div>
      </div>

      <div className='flex gap-3 text-[10px] text-white/20 font-mono flex-wrap'>
        {[
          { color: '#c8f135', label: 'Fila 1' },
          { color: '#38bdf8', label: 'Fila 2' },
          { color: '#f97316', label: 'Fila 3' },
          { color: '#a78bfa', label: 'Fila 4' },
        ].map(({ color, label }) => (
          <span key={label} className='flex items-center gap-1'>
            <span
              className='inline-block w-3 h-2 rounded-sm border'
              style={{
                backgroundColor: color + '30',
                borderColor: color + '60',
              }}
            />
            {label}
          </span>
        ))}
        <span className='flex items-center gap-1'>
          <span
            className='inline-block w-2 h-3 border-x border-red-500/60'
            style={{
              backgroundImage:
                'repeating-linear-gradient(45deg,#ef444466 0,#ef444466 1px,transparent 0,transparent 50%)',
              backgroundSize: '4px 4px',
            }}
          />
          Corte oculto
        </span>
        <span className='flex items-center gap-1'>
          <span className='inline-block w-px h-3 bg-white/60' />
          Posición actual
        </span>
      </div>
    </div>
  );
};
