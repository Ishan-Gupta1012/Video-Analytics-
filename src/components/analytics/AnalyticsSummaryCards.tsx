import React from 'react';
import { VideoAnalyticsSummary } from '@/lib/analytics/types';
import { formatDuration } from '@/lib/video/format';

interface AnalyticsSummaryCardsProps {
  summary: VideoAnalyticsSummary | null;
}

export default function AnalyticsSummaryCards({ summary }: AnalyticsSummaryCardsProps) {
  if (!summary) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm animate-pulse">
            <div className="h-4 w-24 bg-slate-100 dark:bg-slate-800 rounded mb-2"></div>
            <div className="h-8 w-16 bg-slate-100 dark:bg-slate-800 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  const sections = [
    {
      title: 'Time Metrics',
      items: [
        { label: 'Duration', value: formatDuration(summary.videoDurationSeconds), sub: 'Total video length' },
        { label: 'Unique Watched', value: formatDuration(summary.uniqueWatchedSeconds), sub: 'Total coverage' },
        { label: 'Total Watched', value: formatDuration(summary.totalVideoSecondsWatched), sub: 'Incl. repeats' },
        { label: 'Wall-Clock Time', value: formatDuration(summary.wallClockSeconds), sub: 'Real time spent' },
      ]
    },
    {
      title: 'Progress & Status',
      items: [
        { label: 'Completion', value: `${Math.round(summary.completionPercentage)}%`, sub: summary.completed ? 'COMPLETED' : 'IN PROGRESS' },
        { label: 'Last Position', value: formatDuration(summary.lastPositionSeconds), sub: 'Where they left off' },
        { label: 'Max Reached', value: formatDuration(summary.maxPositionSeconds), sub: 'Furthest point seen' },
        { label: 'Repeat Ratio', value: summary.totalVideoSecondsWatched > 0 
          ? `${Math.round((summary.repeatWatchedSeconds / summary.totalVideoSecondsWatched) * 100)}%` 
          : '0%', sub: 'Portion of rewatched time' },
      ]
    },
    {
      title: 'Interaction Counts',
      items: [
        { label: 'Plays', value: summary.playCount, sub: 'Times started' },
        { label: 'Pauses', value: summary.pauseCount, sub: 'Interruptions' },
        { label: 'Seeks', value: summary.seekCount, sub: 'Navigation jumps' },
        { label: 'Rate Changes', value: summary.rateChangeCount, sub: 'Speed adjustments' },
      ]
    }
  ];

  return (
    <div className="space-y-8">
      {sections.map((section, idx) => (
        <div key={idx} className="space-y-3">
          <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
            {section.title}
          </h4>
          <div className="grid grid-cols-1 gap-3">
            {section.items.map((item, i) => (
              <div 
                key={i} 
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">{item.label}</p>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    item.label === 'Completion' && summary.completed 
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' 
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                  }`}>
                    {item.sub}
                  </span>
                </div>
                <div className="mt-1">
                  <h4 className="text-xl font-black">{item.value}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      
      <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/30">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-lg text-blue-600 dark:text-blue-400">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <p className="text-[10px] font-bold text-blue-600/60 dark:text-blue-400/60 uppercase tracking-wider">Current Speed</p>
            <p className="text-lg font-black text-blue-700 dark:text-blue-300">{summary.currentPlaybackRate}x</p>
          </div>
        </div>
      </div>
    </div>
  );
}
