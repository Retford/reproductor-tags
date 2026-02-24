import { useCallback, useMemo, useRef, useState } from 'react';
import { trashTags, videoTags } from '../data/videoData';
import { buildCutPoints } from '../domain/buildCutPoints';
import { buildLayoutTags } from '../domain/buildLayoutTags';
import { buildSegments } from '../domain/buildSegments';
import { findActiveTagIndex } from '../domain/findActiveTagIndex';
import { getSkipTarget } from '../domain/getSkipTarget';
import { realToVirtual } from '../domain/realToVirtual';
import { virtualDuration } from '../domain/virtualDuration';
import { virtualToReal } from '../domain/virtualToReal';

import type { SyntheticEvent } from 'react';
import type { LayoutTag, Segment } from '../types/video.types';

export interface UseVideoPlayerReturn {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  virtualTime: number;
  virtualDurationTotal: number;
  segments: Segment[];
  layoutTags: LayoutTag[];
  cutPoints: number[];
  playing: boolean;
  activeTagIdx: number | null;
  togglePlay: () => void;
  seekVirtual: (virtualTime: number) => void;
  videoEvents: {
    onTimeUpdate: (e: SyntheticEvent<HTMLVideoElement>) => void;
    onLoadedMetadata: (e: SyntheticEvent<HTMLVideoElement>) => void;
    onPlay: () => void;
    onPause: () => void;
    onEnded: () => void;
  };
}

export function useVideoPlayer(): UseVideoPlayerReturn {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [realDuration, setRealDuration] = useState<number>(0);
  const [virtualTime, setVirtualTime] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(false);
  const [activeTagIdx, setActiveTagIdx] = useState<number | null>(null);

  const segments = useMemo<Segment[]>(
    () => buildSegments(realDuration, trashTags),
    [realDuration],
  );

  const virtualDurationTotal = useMemo(
    () => virtualDuration(segments),
    [segments],
  );

  const layoutTags = useMemo<LayoutTag[]>(
    () => buildLayoutTags(videoTags, segments),
    [segments],
  );

  const cutPoints = useMemo(
    () => buildCutPoints(videoTags, segments),
    [segments],
  );

  const onTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    const realTime = video.currentTime;

    const skipTo = getSkipTarget(realTime, trashTags);
    if (skipTo !== null) {
      video.currentTime = skipTo;
      return;
    }

    setVirtualTime(realToVirtual(realTime, segments));
    const idx = findActiveTagIndex(realTime, videoTags);
    setActiveTagIdx(idx === -1 ? null : idx);
  }, [segments]);

  const onLoadedMetadata = useCallback(() => {
    setRealDuration(videoRef.current?.duration ?? 0);
  }, []);

  const onPlay = useCallback(() => setPlaying(true), []);
  const onPause = useCallback(() => setPlaying(false), []);
  const onEnded = useCallback(() => setPlaying(false), []);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) {
      video.pause();
    } else {
      void video.play();
    }
  }, [playing]);

  const seekVirtual = useCallback(
    (vt: number) => {
      const video = videoRef.current;
      if (!video || segments.length === 0) return;
      const clamped = Math.max(0, Math.min(virtualDurationTotal, vt));
      video.currentTime = virtualToReal(clamped, segments);
      setVirtualTime(clamped);
    },
    [segments, virtualDurationTotal],
  );

  return {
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
    videoEvents: { onTimeUpdate, onLoadedMetadata, onPlay, onPause, onEnded },
  };
}
