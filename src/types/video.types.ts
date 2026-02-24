export interface VideoTag {
  id: number;
  label: string;
  start: number;
  end: number;
}

export interface TrashTag {
  id: string;
  start: number;
  end: number;
}

export type NavPhase = 'start' | 'end';

export interface NavState {
  tagIdx: number;
  phase: NavPhase;
}

export interface Segment {
  realStart: number;
  realEnd: number;
  virtualStart: number;
  virtualEnd: number;
}

export interface LayoutTag {
  tagIdx: number;
  virtualStart: number;
  virtualEnd: number;
  lane: number;
}
