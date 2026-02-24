import { toPct } from '../../../utils/toPct';

interface PlayedTrackProps {
  virtualTime: number;
  virtualDuration: number;
}

export const PlayedTrack = ({
  virtualTime,
  virtualDuration,
}: PlayedTrackProps) => {
  return (
    <div
      className='absolute inset-y-0 left-0 bg-[#c8f135]/25 pointer-events-none'
      style={{ width: toPct(virtualTime, virtualDuration) }}
    />
  );
};
