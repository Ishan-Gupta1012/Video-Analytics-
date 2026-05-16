export interface VideoMetadata {
  name: string;
  size: number;
  type: string;
  duration: number;
  lastModified: number;
}

export interface VideoState {
  currentTime: number;
  duration: number;
  isPlaying: boolean;
  playbackRate: number;
}
