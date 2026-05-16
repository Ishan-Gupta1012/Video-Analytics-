import React from 'react';
import { VideoAnalyticsEvent } from '@/lib/analytics/types';
import { formatDuration } from '@/lib/video/format';

interface EventTimelineProps {
  events: VideoAnalyticsEvent[];
}

export default function EventTimeline({ events }: EventTimelineProps) {
  const recentEvents = [...events].reverse().slice(0, 20);

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'play': return '▶️';
      case 'pause': return '⏸️';
      case 'seek': return '⏩';
      case 'ratechange': return '⚡';
      case 'ended': return '🏁';
      default: return '📍';
    }
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case 'play': return 'text-green-500 bg-green-50 dark:bg-green-900/20';
      case 'pause': return 'text-amber-500 bg-amber-50 dark:bg-amber-900/20';
      case 'seek': return 'text-blue-500 bg-blue-50 dark:bg-blue-900/20';
      case 'ratechange': return 'text-purple-500 bg-purple-50 dark:bg-purple-900/20';
      case 'ended': return 'text-slate-700 bg-slate-100 dark:bg-slate-800';
      default: return 'text-slate-400 bg-slate-50 dark:bg-slate-800';
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <div>
          <h3 className="font-bold text-lg">Event Log</h3>
          <p className="text-xs text-slate-500">Real-time interaction history</p>
        </div>
        <span className="text-[10px] font-black bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded uppercase tracking-tighter">
          {events.length} TOTAL
        </span>
      </div>
      <div className="p-6 overflow-y-auto max-h-[400px]">
        {recentEvents.length === 0 ? (
          <div className="text-center py-12 text-slate-400 italic">No events recorded yet</div>
        ) : (
          <div className="space-y-4">
            {recentEvents.map((event, i) => (
              <div key={i} className="flex gap-4 items-start relative group">
                {i !== recentEvents.length - 1 && (
                  <div className="absolute left-[13px] top-8 bottom-[-16px] w-[2px] bg-slate-100 dark:bg-slate-800" />
                )}
                <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[10px] z-10 ${getEventColor(event.type)} shadow-sm transition-transform group-hover:scale-110`}>
                  {getEventIcon(event.type)}
                </div>
                <div className="flex-1 pt-0.5">
                  <div className="flex justify-between items-center">
                    <p className="text-sm font-black capitalize tracking-tight">{event.type}</p>
                    <p className="text-[10px] font-bold text-slate-400">
                      {new Date(event.timestamp).toLocaleTimeString([], { hour12: false, minute: '2-digit', second: '2-digit' })}
                    </p>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Position: <span className="font-bold text-slate-700 dark:text-slate-300">{formatDuration(event.currentTime)}</span>
                    {event.playbackRate && (
                      <span className="ml-2 px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-black">
                        {event.playbackRate}x
                      </span>
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
