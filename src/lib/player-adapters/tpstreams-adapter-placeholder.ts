import { VideoPlayerAnalyticsAdapter } from './types';

/**
 * Placeholder for TPStreams Analytics Adapter.
 * This will be fully implemented when the TPStreams SDK is integrated.
 */
export class TpStreamsAnalyticsAdapterPlaceholder implements VideoPlayerAnalyticsAdapter {
  private player: any; // Will be TPStreams Player instance

  constructor(player: any) {
    this.player = player;
  }

  getCurrentTime(): number | Promise<number> {
    // TODO: Map to TPStreams player.getCurrentTime()
    return 0;
  }

  getDuration(): number | Promise<number> {
    // TODO: Map to TPStreams player.getDuration()
    return 0;
  }

  getPlaybackRate(): number | Promise<number> {
    // TODO: Map to TPStreams player.getPlaybackRate()
    return 1;
  }

  onPlay(callback: () => void): void {
    // TODO: Map TPStreams 'play' event
  }

  onPause(callback: () => void): void {
    // TODO: Map TPStreams 'pause' event
  }

  onTimeUpdate(callback: () => void): void {
    // TODO: Map TPStreams 'timeupdate' event
  }

  onSeeking(callback: () => void): void {
    // TODO: Map TPStreams 'seeking' event (if supported)
  }

  onSeeked(callback: () => void): void {
    // TODO: Map TPStreams 'seeked' event
  }

  onRateChange(callback: () => void): void {
    // TODO: Map TPStreams 'ratechange' event
  }

  onEnded(callback: () => void): void {
    // TODO: Map TPStreams 'ended' event
  }

  onLoadedMetadata(callback: () => void): void {
    // TODO: Map TPStreams 'loadedmetadata' event (or equivalent)
  }

  destroy(): void {
    // TODO: Clean up event listeners from TPStreams player
  }
}
