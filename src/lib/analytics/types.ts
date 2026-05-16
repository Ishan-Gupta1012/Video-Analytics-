export interface WatchSegment {
  id: string;
  startSecond: number;
  endSecond: number;
  playbackRate: number;
  source: 'play' | 'seek';
  createdAt: number;
}

export interface VideoAnalyticsSummary {
  videoDurationSeconds: number;
  totalVideoSecondsWatched: number;
  uniqueWatchedSeconds: number;
  repeatWatchedSeconds: number;
  wallClockSeconds: number;
  completionPercentage: number;
  completed: boolean;
  lastPositionSeconds: number;
  maxPositionSeconds: number;
  playCount: number;
  pauseCount: number;
  seekCount: number;
  rateChangeCount: number;
  endedCount: number;
  currentPlaybackRate: number;
  events: VideoAnalyticsEvent[];
}

export type VideoAnalyticsEventType = 
  | 'play' 
  | 'pause' 
  | 'seek' 
  | 'ratechange' 
  | 'ended' 
  | 'timeupdate';

export interface VideoAnalyticsEvent {
  type: VideoAnalyticsEventType;
  currentTime: number;
  timestamp: number;
  playbackRate?: number;
}

export interface VideoAnalyticsState {
  segments: WatchSegment[];
  summary: VideoAnalyticsSummary;
}

export interface Range {
  start: number;
  end: number;
}
