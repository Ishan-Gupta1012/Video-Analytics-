import { WatchSegment, VideoAnalyticsSummary, Range, VideoAnalyticsEvent } from './types';
import { mergeRanges, sumRanges } from './ranges';

export function calculateTotalWatchedSeconds(segments: WatchSegment[]): number {
  return segments.reduce((acc, seg) => acc + (seg.endSecond - seg.startSecond), 0);
}

export function calculateUniqueWatchedSeconds(segments: WatchSegment[]): number {
  const ranges: Range[] = segments.map(seg => ({
    start: seg.startSecond,
    end: seg.endSecond
  }));
  const merged = mergeRanges(ranges);
  return sumRanges(merged);
}

export function calculateRepeatWatchedSeconds(segments: WatchSegment[]): number {
  const total = calculateTotalWatchedSeconds(segments);
  const unique = calculateUniqueWatchedSeconds(segments);
  return Math.max(0, total - unique);
}

export function calculateCompletionPercentage(
  uniqueWatchedSeconds: number, 
  durationSeconds: number
): number {
  if (durationSeconds <= 0) return 0;
  const percentage = (uniqueWatchedSeconds / durationSeconds) * 100;
  return Math.min(100, Math.max(0, percentage));
}

export function isCompleted(
  completionPercentage: number, 
  threshold: number = 90
): boolean {
  return completionPercentage >= threshold;
}

interface CalculateSummaryParams {
  durationSeconds: number;
  segments: WatchSegment[];
  playCount: number;
  pauseCount: number;
  seekCount: number;
  rateChangeCount: number;
  endedCount: number;
  lastPositionSeconds: number;
  maxPositionSeconds: number;
  currentPlaybackRate: number;
  wallClockSeconds: number;
  events: VideoAnalyticsEvent[];
}

export function calculateAnalyticsSummary(params: CalculateSummaryParams): VideoAnalyticsSummary {
  const { 
    durationSeconds, 
    segments, 
    playCount, 
    pauseCount, 
    seekCount, 
    rateChangeCount, 
    endedCount,
    lastPositionSeconds,
    maxPositionSeconds,
    currentPlaybackRate,
    wallClockSeconds,
    events
  } = params;

  const totalVideoSecondsWatched = calculateTotalWatchedSeconds(segments);
  const uniqueWatchedSeconds = calculateUniqueWatchedSeconds(segments);
  const repeatWatchedSeconds = totalVideoSecondsWatched - uniqueWatchedSeconds;
  const completionPercentage = calculateCompletionPercentage(uniqueWatchedSeconds, durationSeconds);
  const completed = isCompleted(completionPercentage);

  return {
    videoDurationSeconds: durationSeconds,
    totalVideoSecondsWatched,
    uniqueWatchedSeconds,
    repeatWatchedSeconds,
    wallClockSeconds,
    completionPercentage,
    completed,
    lastPositionSeconds,
    maxPositionSeconds,
    playCount,
    pauseCount,
    seekCount,
    rateChangeCount,
    endedCount,
    currentPlaybackRate,
    events
  };
}
