import type { VideoTag } from '../../types/video.types';
import { fmt } from '../../utils/fmt';

interface TimelineTagProps {
  tag: VideoTag;
  virtualStart: number;
  virtualEnd: number;
  isActive: boolean;
  lane: number;
  onClick: () => void;
}

const LANE_COLORS = [
  {
    bg: '#c8f13518',
    border: '#c8f13560',
    text: '#c8f135',
    active: '#c8f13530',
  },
  {
    bg: '#38bdf818',
    border: '#38bdf860',
    text: '#38bdf8',
    active: '#38bdf830',
  },
  {
    bg: '#f9731618',
    border: '#f9731660',
    text: '#f97316',
    active: '#f9731630',
  },
  {
    bg: '#380ac417',
    border: '#a78bfa60',
    text: '#a78bfa',
    active: '#a78bfa30',
  },
  {
    bg: '#34d39918',
    border: '#34d39960',
    text: '#34d399',
    active: '#34d39930',
  },
];

export const TimelineTag = ({
  tag,
  virtualStart,
  virtualEnd,
  isActive,
  lane,
  onClick,
}: TimelineTagProps) => {
  const color = LANE_COLORS[lane % LANE_COLORS.length];
  const widthSeconds = virtualEnd - virtualStart;

  return (
    <button
      onClick={onClick}
      title={`${tag.label}  ${fmt(virtualStart)} → ${fmt(virtualEnd)}`}
      className='w-full h-full rounded border flex items-center px-1.5 overflow-hidden transition-all duration-150 hover:brightness-125 focus:outline-none text-left relative'
      style={{
        backgroundColor: isActive ? color.active : color.bg,
        borderColor: isActive ? color.text : color.border,
        boxShadow: isActive ? `0 0 10px ${color.text}44` : 'none',
      }}
    >
      <span
        className='absolute left-0 top-0 bottom-0 w-0.5 rounded-l'
        style={{ backgroundColor: color.text, opacity: isActive ? 1 : 0.5 }}
      />

      <span className='flex flex-col min-w-0 leading-none gap-0.5 pl-1'>
        <span
          className='text-[10px] font-medium truncate block'
          style={{ color: isActive ? color.text : color.text + 'cc' }}
        >
          {tag.label}
        </span>

        {widthSeconds * 3 > 70 && (
          <span
            className='text-[8px] font-mono tabular-nums truncate block opacity-60'
            style={{ color: color.text }}
          >
            {fmt(virtualStart)} – {fmt(virtualEnd)}
          </span>
        )}
      </span>
    </button>
  );
};
