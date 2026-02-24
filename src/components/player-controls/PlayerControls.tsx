import { videoTags } from '../../data/videoData';
import { fmt } from '../../utils/fmt';

interface PlayerControlsProps {
  playing: boolean;
  virtualTime: number;
  virtualDuration: number;
  activeTagIdx: number | null;
  onTogglePlay: () => void;
}

function PlayIcon() {
  return (
    <svg viewBox='0 0 24 24' fill='currentColor' className='w-5 h-5'>
      <path d='M8 5v14l11-7z' />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox='0 0 24 24' fill='currentColor' className='w-5 h-5'>
      <path d='M6 19h4V5H6v14zm8-14v14h4V5h-4z' />
    </svg>
  );
}

export const PlayerControls = ({
  playing,
  virtualTime,
  virtualDuration,
  activeTagIdx,
  onTogglePlay,
}: PlayerControlsProps) => {
  const activeTag = activeTagIdx !== null ? videoTags[activeTagIdx] : null;

  return (
    <div className='flex items-center gap-4 px-5 py-3 border-t border-white/6 bg-[#0c0c13]'>
      <button
        onClick={onTogglePlay}
        aria-label={playing ? 'Pausar' : 'Reproducir'}
        className='flex items-center justify-center w-9 h-9 rounded-full bg-[#c8f135] text-black hover:bg-[#d8ff45] active:scale-95 transition-all duration-150 shadow-[0_0_14px_#c8f13544]'
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>

      {/* Tiempo virtual (lo que percibe el usuario) */}
      <span className='text-sm tabular-nums text-white/50 font-mono'>
        <span className='text-white/80'>{fmt(virtualTime)}</span>
        <span className='mx-1'>/</span>
        {fmt(virtualDuration)}
      </span>

      {activeTag && (
        <span className='ml-2 text-xs text-[#c8f135]/80 font-mono tracking-wide truncate'>
          ▶ {activeTag.label}
        </span>
      )}

      <span className='ml-auto text-[10px] text-white/15 font-mono hidden sm:block'>
        <b>Controles:</b>{' '}
        <span className='text-white'>[Space] · ← ← · ← →</span>
      </span>
    </div>
  );
};
