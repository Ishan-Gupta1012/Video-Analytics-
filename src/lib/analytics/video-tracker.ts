import { 
  WatchSegment, 
  VideoAnalyticsSummary, 
  VideoAnalyticsEvent,
  VideoAnalyticsEventType
} from './types';
import { calculateAnalyticsSummary } from './calculate';
import { VideoPlayerAnalyticsAdapter } from '@/lib/player-adapters/types';

export class VideoTracker {
  private adapter: VideoPlayerAnalyticsAdapter;
  private onUpdate: (summary: VideoAnalyticsSummary, segments: WatchSegment[]) => void;
  
  private segments: WatchSegment[] = [];
  private events: VideoAnalyticsEvent[] = [];
  private lastPosition: number = 0;
  private maxPosition: number = 0;
  private playCount: number = 0;
  private pauseCount: number = 0;
  private seekCount: number = 0;
  private rateChangeCount: number = 0;
  private endedCount: number = 0;
  private wallClockStartTime: number | null = null;
  private totalWallClockSeconds: number = 0;
  private duration: number = 0;
  private currentRate: number = 1;
  private isTracking: boolean = false;

  constructor(
    adapter: VideoPlayerAnalyticsAdapter, 
    duration: number,
    onUpdate: (summary: VideoAnalyticsSummary, segments: WatchSegment[]) => void
  ) {
    this.adapter = adapter;
    this.duration = duration;
    this.onUpdate = onUpdate;
    this.init();
  }

  private init() {
    this.adapter.onPlay(async () => {
      const time = await this.adapter.getCurrentTime();
      this.handlePlay(time);
      this.triggerUpdate();
    });

    this.adapter.onPause(async () => {
      const time = await this.adapter.getCurrentTime();
      this.handlePause(time);
      this.triggerUpdate();
    });

    this.adapter.onTimeUpdate(async () => {
      const time = await this.adapter.getCurrentTime();
      this.handleTimeUpdate(time);
      this.triggerUpdate();
    });

    this.adapter.onSeeked(async () => {
      const time = await this.adapter.getCurrentTime();
      this.handleSeek(time);
      this.triggerUpdate();
    });

    this.adapter.onRateChange(async () => {
      const rate = await this.adapter.getPlaybackRate();
      this.handleRateChange(rate);
      this.triggerUpdate();
    });

    this.adapter.onEnded(() => {
      this.handleEnded();
      this.triggerUpdate();
    });
  }

  private triggerUpdate() {
    this.onUpdate(this.getSummary(), this.getSegments());
  }

  private addEvent(type: VideoAnalyticsEventType, currentTime: number, playbackRate?: number) {
    this.events.push({
      type,
      currentTime,
      timestamp: Date.now(),
      playbackRate
    });
  }

  private handlePlay(currentTime: number) {
    this.playCount++;
    this.lastPosition = currentTime;
    this.isTracking = true;
    this.wallClockStartTime = Date.now();
    this.addEvent('play', currentTime);
  }

  private handlePause(currentTime: number) {
    if (this.isTracking) {
      this.pauseCount++;
      this.updateWallClock();
      this.isTracking = false;
      this.addEvent('pause', currentTime);
    }
  }

  private handleSeek(currentTime: number) {
    this.seekCount++;
    this.lastPosition = currentTime;
    this.addEvent('seek', currentTime);
  }

  private handleRateChange(rate: number) {
    this.rateChangeCount++;
    this.currentRate = rate;
    this.addEvent('ratechange', this.lastPosition, rate);
  }

  private handleEnded() {
    this.endedCount++;
    this.updateWallClock();
    this.isTracking = false;
    this.addEvent('ended', this.duration);
  }

  private handleTimeUpdate(currentTime: number) {
    if (!this.isTracking) return;

    const delta = currentTime - this.lastPosition;
    
    if (delta > 0 && delta < 1.0) {
      this.segments.push({
        id: Math.random().toString(36).substring(2, 11),
        startSecond: this.lastPosition,
        endSecond: currentTime,
        playbackRate: this.currentRate,
        source: 'play',
        createdAt: Date.now()
      });
      
      if (currentTime > this.maxPosition) {
        this.maxPosition = currentTime;
      }
    }

    this.lastPosition = currentTime;
    this.updateWallClock();
  }

  private updateWallClock() {
    if (this.wallClockStartTime) {
      const now = Date.now();
      this.totalWallClockSeconds += (now - this.wallClockStartTime) / 1000;
      this.wallClockStartTime = now;
    }
  }

  public getSummary(): VideoAnalyticsSummary {
    return calculateAnalyticsSummary({
      durationSeconds: this.duration,
      segments: this.segments,
      playCount: this.playCount,
      pauseCount: this.pauseCount,
      seekCount: this.seekCount,
      rateChangeCount: this.rateChangeCount,
      endedCount: this.endedCount,
      lastPositionSeconds: this.lastPosition,
      maxPositionSeconds: this.maxPosition,
      currentPlaybackRate: this.currentRate,
      wallClockSeconds: Math.floor(this.totalWallClockSeconds),
      events: [...this.events]
    });
  }

  public getSegments(): WatchSegment[] {
    return [...this.segments];
  }

  public reset() {
    this.segments = [];
    this.events = [];
    this.lastPosition = 0;
    this.maxPosition = 0;
    this.playCount = 0;
    this.pauseCount = 0;
    this.seekCount = 0;
    this.rateChangeCount = 0;
    this.endedCount = 0;
    this.totalWallClockSeconds = 0;
    this.wallClockStartTime = this.isTracking ? Date.now() : null;
    this.triggerUpdate();
  }
}
