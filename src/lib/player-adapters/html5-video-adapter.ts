import { VideoPlayerAnalyticsAdapter } from './types';

export class Html5VideoAnalyticsAdapter implements VideoPlayerAnalyticsAdapter {
  private video: HTMLVideoElement;
  private listeners: Map<string, () => void> = new Map();

  constructor(video: HTMLVideoElement) {
    this.video = video;
  }

  getCurrentTime(): number {
    return this.video.currentTime;
  }

  getDuration(): number {
    return this.video.duration;
  }

  getPlaybackRate(): number {
    return this.video.playbackRate;
  }

  onPlay(callback: () => void): void {
    this.addListener('play', callback);
  }

  onPause(callback: () => void): void {
    this.addListener('pause', callback);
  }

  onTimeUpdate(callback: () => void): void {
    this.addListener('timeupdate', callback);
  }

  onSeeking(callback: () => void): void {
    this.addListener('seeking', callback);
  }

  onSeeked(callback: () => void): void {
    this.addListener('seeked', callback);
  }

  onRateChange(callback: () => void): void {
    this.addListener('ratechange', callback);
  }

  onEnded(callback: () => void): void {
    this.addListener('ended', callback);
  }

  onLoadedMetadata(callback: () => void): void {
    this.addListener('loadedmetadata', callback);
  }

  private addListener(event: string, callback: () => void) {
    this.video.addEventListener(event, callback);
    this.listeners.set(event, callback);
  }

  destroy(): void {
    this.listeners.forEach((callback, event) => {
      this.video.removeEventListener(event, callback);
    });
    this.listeners.clear();
  }
}
