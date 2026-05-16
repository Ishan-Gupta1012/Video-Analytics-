import { VideoAnalyticsSummary, WatchSegment } from './types';
import { generateHeatmapBuckets } from './heatmap';
import { formatDuration } from '@/lib/video/format';

export interface Insight {
  type: 'info' | 'warning' | 'success';
  message: string;
}

export function generateInsights(summary: VideoAnalyticsSummary, segments: WatchSegment[]): Insight[] {
  const insights: Insight[] = [];

  // Completion Insights
  if (summary.completed) {
    insights.push({ type: 'success', message: 'Video completed based on 90% unique watch threshold.' });
  } else if (summary.completionPercentage > 70) {
    insights.push({ type: 'info', message: `Near completion (${Math.round(summary.completionPercentage)}%). Almost there!` });
  } else if (summary.completionPercentage < 30 && summary.totalVideoSecondsWatched > 0) {
    insights.push({ type: 'warning', message: 'Low engagement: less than 30% unique watch coverage.' });
  }

  // Seeking Insights
  if (summary.maxPositionSeconds > summary.videoDurationSeconds * 0.95 && !summary.completed) {
    insights.push({ type: 'warning', message: 'Student reached near the end but did not genuinely complete (skipped sections).' });
  }

  // Skipping Insights
  const buckets = generateHeatmapBuckets(summary.videoDurationSeconds, segments);
  const skippedBuckets = buckets.filter(b => b.status === 'skipped');
  if (skippedBuckets.length > buckets.length * 0.3) {
    insights.push({ type: 'warning', message: 'Student skipped a large portion of the video.' });
  }

  // Repeat Insights
  const repeatedBuckets = buckets.filter(b => b.status === 'repeated');
  if (repeatedBuckets.length > 0) {
    const mostRepeated = [...repeatedBuckets].sort((a, b) => b.intensity - a.intensity)[0];
    insights.push({ 
      type: 'info', 
      message: `Most repeated section: ${formatDuration(mostRepeated.start)} - ${formatDuration(mostRepeated.end)}.` 
    });
    
    if (repeatedBuckets.length > buckets.length * 0.2) {
        insights.push({ type: 'info', message: 'Student repeated some sections multiple times.' });
    }
  }

  // Speed Insights
  if (summary.currentPlaybackRate > 1.5) {
    insights.push({ type: 'info', message: 'Student is currently watching at high speed.' });
  }
  
  const highSpeedSegments = segments.filter(s => s.playbackRate >= 2);
  if (highSpeedSegments.length > segments.length * 0.5 && segments.length > 0) {
    insights.push({ type: 'info', message: 'Student watched mostly at 2x speed.' });
  }

  return insights;
}
