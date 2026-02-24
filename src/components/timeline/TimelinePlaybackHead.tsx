import { fmt } from '../../utils/fmt';

interface TimelinePlaybackHeadProps {
  virtualTime: number;
  pxPerSecond: number;
  top: number;
  height: number;
}

export const TimelinePlaybackHead = ({
  virtualTime,
  pxPerSecond,
  top,
  height,
}: TimelinePlaybackHeadProps) => {
  const left = virtualTime * pxPerSecond;

  return (
    <div
      className='absolute z-20 pointer-events-none'
      style={{ left, top: top - 16, height: height + 16 }}
    >
      <div className='flex flex-col items-center -translate-x-1/2'>
        <span className='text-[9px] font-mono text-white/90 bg-[#1a1a28] px-1.5 py-0.5 rounded leading-tight whitespace-nowrap'>
          {fmt(virtualTime)}
        </span>
        <div
          className='w-0 h-0'
          style={{
            borderLeft: '4px solid transparent',
            borderRight: '4px solid transparent',
            borderTop: '5px solid rgba(255,255,255,0.8)',
          }}
        />
      </div>

      {/* Línea vertical */}
      <div
        className='absolute top-0 left-0 -translate-x-1/2 w-px'
        style={{
          height: height + 16,
          background: 'rgba(255,255,255,0.7)',
          boxShadow: '0 0 4px rgba(255,255,255,0.4)',
        }}
      />
    </div>
  );
};
