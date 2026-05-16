import React, { useMemo } from 'react';
import { WatchSegment } from '@/lib/analytics/types';
import { generateHeatmapBuckets, HeatmapBucket } from '@/lib/analytics/heatmap';
import { formatDuration } from '@/lib/video/format';

interface VideoHeatmapProps {
  durationSeconds: number;
  segments: WatchSegment[];
}

export default function VideoHeatmap({ durationSeconds, segments }: VideoHeatmapProps) {
  const buckets = useMemo(() => 
    generateHeatmapBuckets(durationSeconds, segments), 
    [durationSeconds, segments]
  );

  const getIntensityColor = (bucket: HeatmapBucket) => {
    if (bucket.status === 'skipped') return 'bg-slate-100 dark:bg-slate-800';
    
    // Intensity mapping
    if (bucket.status === 'repeated') {
      if (bucket.intensity > 2.0) return 'bg-indigo-700 dark:bg-indigo-400';
      return 'bg-indigo-500 dark:bg-indigo-500';
    }
    
    // Watched
    if (bucket.intensity < 0.5) return 'bg-blue-300 dark:bg-blue-700';
    return 'bg-blue-500 dark:bg-blue-600';
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="font-bold text-sm">Engagement Heatmap</h4>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-slate-200 dark:bg-slate-700"></div>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Skipped</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Watched</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Repeated</span>
          </div>
        </div>
      </div>

      <div className="relative group">
        <div className="flex gap-0.5 h-12 w-full items-end">
          {buckets.map((bucket, i) => (
            <div
              key={i}
              className={`flex-1 min-w-[2px] transition-all duration-300 rounded-t-sm hover:scale-y-110 hover:z-10 cursor-pointer ${getIntensityColor(bucket)}`}
              title={`${formatDuration(bucket.start)} - ${formatDuration(bucket.end)}\nIntensity: ${Math.round(bucket.intensity * 100)}%\nStatus: ${bucket.status}`}
              style={{ 
                height: `${Math.min(100, Math.max(10, bucket.intensity * 100))}%`,
                opacity: bucket.status === 'skipped' ? 0.3 : 1
              }}
            />
          ))}
        </div>
        
        {/* Timeline Axis Labels */}
        <div className="flex justify-between mt-2 px-1">
          <span className="text-[10px] font-bold text-slate-400">0:00</span>
          <span className="text-[10px] font-bold text-slate-400">{formatDuration(durationSeconds / 2)}</span>
          <span className="text-[10px] font-bold text-slate-400">{formatDuration(durationSeconds)}</span>
        </div>
      </div>
    </div>
  );
}
