export interface VideoPlayerAnalyticsAdapter {
  getCurrentTime(): number | Promise<number>;
  getDuration(): number | Promise<number>;
  getPlaybackRate(): number | Promise<number>;

  onPlay(callback: () => void): void;
  onPause(callback: () => void): void;
  onTimeUpdate(callback: () => void): void;
  onSeeking(callback: () => void): void;
  onSeeked(callback: () => void): void;
  onRateChange(callback: () => void): void;
  onEnded(callback: () => void): void;
  onLoadedMetadata(callback: () => void): void;

  destroy(): void;
}
