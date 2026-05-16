import React from 'react';
import { SavedAnalyticsSession } from '@/lib/storage/types';
import { formatDuration } from '@/lib/video/format';

interface SessionHistoryProps {
  sessions: SavedAnalyticsSession[];
  onOpen: (session: SavedAnalyticsSession) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
  currentSessionId: string | null;
}

export default function SessionHistory({ 
  sessions, 
  onOpen, 
  onDelete, 
  onClearAll,
  currentSessionId
}: SessionHistoryProps) {
  if (sessions.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center">
        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-bold">No Session History</h3>
        <p className="text-sm text-slate-500 mt-1 max-w-xs mx-auto">
          Your analyzed videos will appear here for quick access later.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <div>
          <h3 className="font-bold text-lg">Project Library</h3>
          <p className="text-xs text-slate-500">History of analyzed local videos</p>
        </div>
        <button 
          onClick={() => { if(confirm('Clear all history?')) onClearAll(); }}
          className="text-[10px] font-black text-red-400 hover:text-red-500 uppercase tracking-widest transition-colors"
        >
          Clear All
        </button>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[600px] overflow-y-auto">
        {sessions.map((session) => {
          const isCurrent = currentSessionId === session.id;
          return (
            <div 
              key={session.id} 
              className={`p-5 transition-colors group relative ${isCurrent ? 'bg-blue-50/50 dark:bg-blue-900/10' : 'hover:bg-slate-50 dark:hover:bg-slate-800/30'}`}
            >
              <div className="flex justify-between items-start mb-3">
                <div className="space-y-0.5 max-w-[70%]">
                  <h4 className="font-bold text-sm truncate">{session.metadata.name}</h4>
                  <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-tighter">
                    <span>{formatDuration(session.metadata.duration)}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-200 dark:bg-slate-700"></span>
                    <span>{new Date(session.updatedAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                    session.summary.completed 
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' 
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                  }`}>
                    {session.summary.completed ? 'Done' : `${Math.round(session.summary.completionPercentage)}%`}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="bg-white/50 dark:bg-black/20 p-2 rounded-lg border border-slate-100 dark:border-white/5">
                  <p className="text-[8px] font-bold text-slate-400 uppercase">Unique</p>
                  <p className="text-xs font-black">{formatDuration(session.summary.uniqueWatchedSeconds)}</p>
                </div>
                <div className="bg-white/50 dark:bg-black/20 p-2 rounded-lg border border-slate-100 dark:border-white/5">
                  <p className="text-[8px] font-bold text-slate-400 uppercase">Total</p>
                  <p className="text-xs font-black">{formatDuration(session.summary.totalVideoSecondsWatched)}</p>
                </div>
                <div className="bg-white/50 dark:bg-black/20 p-2 rounded-lg border border-slate-100 dark:border-white/5">
                  <p className="text-[8px] font-bold text-slate-400 uppercase">Repeat</p>
                  <p className="text-xs font-black">{formatDuration(session.summary.repeatWatchedSeconds)}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => onOpen(session)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    isCurrent 
                      ? 'bg-blue-600 text-white cursor-default' 
                      : 'bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {isCurrent ? 'Viewing' : 'Open Project'}
                </button>
                <button 
                  onClick={() => onDelete(session.id)}
                  className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-900/30 text-slate-400 hover:text-red-500 transition-colors"
                  title="Delete Session"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
