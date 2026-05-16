import { Range } from './types';

/**
 * Merges overlapping or adjacent ranges into a sorted list of unique ranges.
 */
export function mergeRanges(ranges: Range[]): Range[] {
  if (ranges.length === 0) return [];

  // Filter out invalid ranges and sort by start time
  const sortedRanges = [...ranges]
    .filter(r => r.end > r.start)
    .sort((a, b) => a.start - b.start);

  if (sortedRanges.length === 0) return [];

  const merged: Range[] = [sortedRanges[0]];

  for (let i = 1; i < sortedRanges.length; i++) {
    const current = sortedRanges[i];
    const lastMerged = merged[merged.length - 1];

    if (current.start <= lastMerged.end) {
      // Overlap or adjacent, extend the end if current end is further
      lastMerged.end = Math.max(lastMerged.end, current.end);
    } else {
      // No overlap, add as a new range
      merged.push(current);
    }
  }

  return merged;
}

/**
 * Sums the total length of a list of ranges.
 */
export function sumRanges(ranges: Range[]): number {
  return ranges.reduce((acc, range) => acc + (range.end - range.start), 0);
}
