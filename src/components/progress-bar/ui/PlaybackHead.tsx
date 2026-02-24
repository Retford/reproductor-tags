import { toPct } from '../../../utils/toPct';

interface PlaybackHeadProps {
  virtualTime: number;
  virtualDuration: number;
}

export const PlaybackHead = ({
  virtualTime,
  virtualDuration,
}: PlaybackHeadProps) => {
  return (
    <div
      className='absolute top-0 bottom-0 w-0.5 pointer-events-none'
      style={{
        left: toPct(virtualTime, virtualDuration),
        background: '#c8f135',
        boxShadow: '0 0 8px #c8f135, 0 0 20px #c8f13566',
      }}
    >
      <div className='absolute -top-0.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#c8f135] shadow-[0_0_8px_#c8f135]' />
    </div>
  );
};
