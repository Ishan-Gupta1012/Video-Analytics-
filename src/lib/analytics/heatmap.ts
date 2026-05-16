import { WatchSegment } from './types';
import { mergeRanges, sumRanges } from './ranges';

export interface HeatmapBucket {
  start: number;
  end: number;
  totalWatchedSeconds: number;
  uniqueWatchedSeconds: number;
  intensity: number; // 0 to 1+
  status: 'skipped' | 'watched' | 'repeated';
}

export function getBucketSize(durationSeconds: number): number {
  if (durationSeconds <= 600) return 10; // 10s for <= 10m
  if (durationSeconds <= 3600) return 30; // 30s for <= 60m
  return 60; // 60s for > 60m
}

export function generateHeatmapBuckets(
  durationSeconds: number, 
  segments: WatchSegment[]
): HeatmapBucket[] {
  if (durationSeconds <= 0) return [];

  const bucketSize = getBucketSize(durationSeconds);
  const bucketCount = Math.ceil(durationSeconds / bucketSize);
  const buckets: HeatmapBucket[] = [];

  for (let i = 0; i < bucketCount; i++) {
    const bucketStart = i * bucketSize;
    const bucketEnd = Math.min(bucketStart + bucketSize, durationSeconds);
    const actualBucketDuration = bucketEnd - bucketStart;

    // Find all segment parts that fall into this bucket
    const segmentsInBucket = segments.map(seg => {
      const start = Math.max(seg.startSecond, bucketStart);
      const end = Math.min(seg.endSecond, bucketEnd);
      return { start, end };
    }).filter(range => range.end > range.start);

    const totalWatched = segmentsInBucket.reduce((acc, r) => acc + (r.end - r.start), 0);
    
    const mergedRanges = mergeRanges(segmentsInBucket);
    const uniqueWatched = sumRanges(mergedRanges);

    let status: 'skipped' | 'watched' | 'repeated' = 'skipped';
    if (uniqueWatched > 0) {
      status = totalWatched > uniqueWatched * 1.1 ? 'repeated' : 'watched';
    }

    // Intensity is based on how much of the bucket was watched
    // For 'repeated', it can go above 1.0
    const intensity = totalWatched / actualBucketDuration;

    buckets.push({
      start: bucketStart,
      end: bucketEnd,
      totalWatchedSeconds: totalWatched,
      uniqueWatchedSeconds: uniqueWatched,
      intensity,
      status
    });
  }

  return buckets;
}
