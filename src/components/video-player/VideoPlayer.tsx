import { useVideoPlayer } from '../../hooks/useVideoPlayer';
import { useKeyboardNav } from '../../hooks/useKeyboardNav';
import { ProgressBar } from '../progress-bar/ProgressBar';
import { VideoScreen } from '../video-screen/VideoScreen';
import { PlayerControls } from '../player-controls/PlayerControls';
import { Timeline } from '../timeline/Timeline';

export const VideoPlayer = () => {
  const {
    videoRef,
    virtualTime,
    virtualDurationTotal,
    segments,
    layoutTags,
    cutPoints,
    playing,
    activeTagIdx,
    togglePlay,
    seekVirtual,
    videoEvents,
  } = useVideoPlayer();

  useKeyboardNav({ virtualTime, cutPoints, seekVirtual, togglePlay });

  return (
    <div className='w-full max-w-4xl mx-auto rounded-2xl overflow-hidden border border-white/[0.07] bg-[#0c0c13] shadow-[0_32px_80px_#000000cc,0_0_0_1px_rgba(255,255,255,0.04)]'>
      <VideoScreen videoRef={videoRef} videoEvents={videoEvents} />

      <PlayerControls
        playing={playing}
        virtualTime={virtualTime}
        virtualDuration={virtualDurationTotal}
        activeTagIdx={activeTagIdx}
        onTogglePlay={togglePlay}
      />

      <ProgressBar
        virtualTime={virtualTime}
        virtualDuration={virtualDurationTotal}
        segments={segments}
        activeTagIdx={activeTagIdx}
        onSeek={seekVirtual}
      />

      {/* Línea de tiempo tipo editor */}
      <div className='px-5 pb-5 pt-4 border-t border-white/5'>
        <Timeline
          virtualTime={virtualTime}
          virtualDuration={virtualDurationTotal}
          layoutTags={layoutTags}
          segments={segments}
          activeTagIdx={activeTagIdx}
          onSeek={seekVirtual}
        />
      </div>
    </div>
  );
};
