import { toPct } from '../../../utils/toPct';

interface TagMarkerProps {
  virtualStart: number;
  virtualDuration: number;
}

export const TagMarker = ({
  virtualStart,
  virtualDuration,
}: TagMarkerProps) => {
  return (
    <div
      className='absolute top-0 w-px h-3 bg-[#c8f135]/40 pointer-events-none'
      style={{ left: toPct(virtualStart, virtualDuration) }}
    />
  );
};
