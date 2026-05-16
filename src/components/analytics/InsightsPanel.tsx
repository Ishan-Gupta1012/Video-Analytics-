import React, { useMemo } from 'react';
import { VideoAnalyticsSummary, WatchSegment } from '@/lib/analytics/types';
import { generateInsights, Insight } from '@/lib/analytics/insights';

interface InsightsPanelProps {
  summary: VideoAnalyticsSummary | null;
  segments: WatchSegment[];
}

export default function InsightsPanel({ summary, segments }: InsightsPanelProps) {
  const insights = useMemo(() => 
    summary ? generateInsights(summary, segments) : [], 
    [summary, segments]
  );

  const getInsightStyles = (type: Insight['type']) => {
    switch (type) {
      case 'success': return 'border-green-100 bg-green-50/50 text-green-800 dark:border-green-900/30 dark:bg-green-900/10 dark:text-green-300';
      case 'warning': return 'border-amber-100 bg-amber-50/50 text-amber-800 dark:border-amber-900/30 dark:bg-amber-900/10 dark:text-amber-300';
      default: return 'border-blue-100 bg-blue-50/50 text-blue-800 dark:border-blue-900/30 dark:bg-blue-900/10 dark:text-blue-300';
    }
  };

  const getInsightIcon = (type: Insight['type']) => {
    switch (type) {
      case 'success': return '✅';
      case 'warning': return '⚠️';
      default: return '💡';
    }
  };

  if (!summary || insights.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 flex flex-col items-center justify-center text-center opacity-60">
        <div className="w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-xl mb-4 grayscale">
          🤖
        </div>
        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Awaiting Behavioral Data</p>
        <p className="text-xs text-slate-400 mt-1 italic">Insights will be generated as engagement patterns emerge.</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 dark:border-slate-800">
        <h3 className="font-bold text-lg">AI Behavioral Insights</h3>
        <p className="text-xs text-slate-500">Automated patterns detected in watch behavior</p>
      </div>
      <div className="p-6 space-y-3">
        {insights.map((insight, i) => (
          <div 
            key={i} 
            className={`flex items-start gap-4 p-4 rounded-2xl border transition-all hover:scale-[1.01] ${getInsightStyles(insight.type)}`}
          >
            <span className="text-lg">{getInsightIcon(insight.type)}</span>
            <p className="text-sm font-medium leading-relaxed">{insight.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
