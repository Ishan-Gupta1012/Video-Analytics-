import { VideoAnalyticsSummary, WatchSegment } from '@/lib/analytics/types';
import VideoHeatmap from './VideoHeatmap';
import WatchedSegmentsTable from './WatchedSegmentsTable';
import EventTimeline from './EventTimeline';
import InsightsPanel from './InsightsPanel';

interface AnalyticsDashboardProps {
  summary: VideoAnalyticsSummary | null;
  segments: WatchSegment[];
}

export default function AnalyticsDashboard({ summary, segments }: AnalyticsDashboardProps) {
  if (!summary) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm p-12 flex flex-col items-center justify-center text-center space-y-4">
        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <div className="space-y-1">
          <h3 className="font-bold text-lg">No Analytics Data</h3>
          <p className="text-sm text-slate-500 max-w-xs">Upload and play a video to see live engagement metrics and progress tracking.</p>
        </div>
      </div>
    );
  }

  const completionThreshold = 90;
  const repeatRatio = summary.totalVideoSecondsWatched > 0 
    ? (summary.repeatWatchedSeconds / summary.totalVideoSecondsWatched) * 100 
    : 0;
  const maxPosRatio = (summary.maxPositionSeconds / summary.videoDurationSeconds) * 100;

  return (
    <div className="space-y-8">
      {/* 1. Engagement Performance & Heatmap */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        <div className="xl:col-span-8 space-y-8">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-bold text-lg">Engagement Performance</h3>
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                  summary.completed 
                    ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' 
                    : 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400'
                }`}>
                  {summary.completed ? 'Threshold Met' : 'Tracking Active'}
                </span>
              </div>
            </div>

            <div className="p-8 space-y-10">
              {/* Unique Completion Progress */}
              <div className="space-y-3">
                <div className="flex justify-between items-end">
                  <div>
                    <h4 className="font-bold text-sm">Unique Completion</h4>
                    <p className="text-xs text-slate-500">Coverage of original video timeline</p>
                  </div>
                  <span className="text-xl font-black">{Math.round(summary.completionPercentage)}%</span>
                </div>
                <div className="relative h-4 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-500 ease-out rounded-full ${
                      summary.completed ? 'bg-green-500' : 'bg-blue-600'
                    }`}
                    style={{ width: `${summary.completionPercentage}%` }}
                  ></div>
                  <div 
                    className="absolute top-0 bottom-0 w-0.5 bg-slate-400 dark:bg-slate-500 z-10 flex flex-col items-center"
                    style={{ left: `${completionThreshold}%` }}
                  >
                    <span className="absolute -top-1 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500"></span>
                    <span className="absolute -bottom-6 text-[8px] font-bold text-slate-400 uppercase">90% Goal</span>
                  </div>
                </div>
              </div>

              {/* Grid for Max Pos and Repeat */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-3">
                  <div className="flex justify-between items-end">
                    <div>
                      <h4 className="font-bold text-sm">Discovery Progress</h4>
                      <p className="text-xs text-slate-500">Furthest point reached</p>
                    </div>
                    <span className="text-sm font-bold text-slate-600 dark:text-slate-400">{Math.round(maxPosRatio)}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-indigo-500 transition-all duration-500 ease-out rounded-full"
                      style={{ width: `${maxPosRatio}%` }}
                    ></div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-end">
                    <div>
                      <h4 className="font-bold text-sm">Rewatch Intensity</h4>
                      <p className="text-xs text-slate-500">Ratio of repeat watch time</p>
                    </div>
                    <span className="text-sm font-bold text-slate-600 dark:text-slate-400">{Math.round(repeatRatio)}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-orange-400 transition-all duration-500 ease-out rounded-full"
                      style={{ width: `${repeatRatio}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm p-8">
            <VideoHeatmap 
              durationSeconds={summary.videoDurationSeconds} 
              segments={segments} 
            />
          </div>
        </div>

        <div className="xl:col-span-4">
          <InsightsPanel summary={summary} segments={segments} />
        </div>
      </div>

      {/* 2. Tables and Timeline */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        <div className="xl:col-span-8">
          <WatchedSegmentsTable segments={segments} />
        </div>
        <div className="xl:col-span-4">
          <EventTimeline events={summary.events} />
        </div>
      </div>
    </div>
  );
}
