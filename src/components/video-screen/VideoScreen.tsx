import type { SyntheticEvent } from 'react';
import { VIDEO_SRC } from '../../data/videoData';

interface VideoScreenProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  videoEvents: {
    onTimeUpdate: (e: SyntheticEvent<HTMLVideoElement>) => void;
    onLoadedMetadata: (e: SyntheticEvent<HTMLVideoElement>) => void;
    onPlay: () => void;
    onPause: () => void;
    onEnded: () => void;
  };
}

export const VideoScreen = ({ videoRef, videoEvents }: VideoScreenProps) => {
  return (
    <div className='relative w-full bg-black aspect-video overflow-hidden'>
      <video
        ref={videoRef}
        src={VIDEO_SRC}
        className='w-full h-full object-contain'
        preload='metadata'
        {...videoEvents}
      />
    </div>
  );
};
