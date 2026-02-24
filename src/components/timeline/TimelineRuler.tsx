import { fmt } from '../../utils/fmt';
import { tickInterval } from '../../utils/tickInterval';

interface TimelineRulerProps {
  virtualDuration: number;
  pxPerSecond: number;
}

export const TimelineRuler = ({
  virtualDuration,
  pxPerSecond,
}: TimelineRulerProps) => {
  if (!virtualDuration) return null;

  const interval = tickInterval(virtualDuration);
  const ticks: number[] = [];
  for (let t = 0; t <= virtualDuration; t += interval) {
    ticks.push(t);
  }

  return (
    <div
      className='relative h-5 select-none shrink-0'
      style={{ width: virtualDuration * pxPerSecond }}
    >
      {ticks.map((t) => (
        <div
          key={t}
          className='absolute top-0 flex flex-col items-center'
          style={{ left: t * pxPerSecond }}
        >
          <div className='w-px h-2 bg-white/20' />
          <span className='text-[9px] text-white/25 font-mono mt-0.5 -translate-x-1/2'>
            {fmt(t)}
          </span>
        </div>
      ))}
    </div>
  );
};
