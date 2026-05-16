import { VideoMetadata } from '@/lib/video/types';
import { VideoAnalyticsSummary, WatchSegment } from '@/lib/analytics/types';

export interface SavedAnalyticsSession {
  id: string;
  metadata: VideoMetadata;
  summary: VideoAnalyticsSummary;
  segments: WatchSegment[];
  createdAt: number;
  updatedAt: number;
}

export interface StorageState {
  currentSessionId: string | null;
  sessions: Record<string, SavedAnalyticsSession>;
}
