import React from 'react';
import { WatchSegment } from '@/lib/analytics/types';
import { formatDuration } from '@/lib/video/format';

interface WatchedSegmentsTableProps {
  segments: WatchSegment[];
}

export default function WatchedSegmentsTable({ segments }: WatchedSegmentsTableProps) {
  const reversedSegments = [...segments].reverse().slice(0, 50);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 dark:border-slate-800">
        <h3 className="font-bold text-lg">Watch History</h3>
        <p className="text-xs text-slate-500">Live feed of captured watch segments</p>
      </div>
      <div className="overflow-x-auto max-h-[400px] overflow-y-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800/50 sticky top-0 z-10">
            <tr>
              <th className="px-6 py-3 font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px]">#</th>
              <th className="px-6 py-3 font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px]">Range</th>
              <th className="px-6 py-3 font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px]">Length</th>
              <th className="px-6 py-3 font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px]">Speed</th>
              <th className="px-6 py-3 font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px]">Source</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {reversedSegments.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-slate-400 italic">No segments recorded yet</td>
              </tr>
            ) : (
              reversedSegments.map((seg, i) => (
                <tr key={seg.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-slate-400">
                    {segments.length - i}
                  </td>
                  <td className="px-6 py-4 font-medium">
                    {formatDuration(seg.startSecond)} - {formatDuration(seg.endSecond)}
                  </td>
                  <td className="px-6 py-4 text-slate-500">
                    {(seg.endSecond - seg.startSecond).toFixed(1)}s
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-bold">
                      {seg.playbackRate}x
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-black uppercase tracking-widest ${
                      seg.source === 'play' ? 'text-green-600' : 'text-blue-600'
                    }`}>
                      {seg.source}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {segments.length > 50 && (
        <div className="p-4 bg-slate-50 dark:bg-slate-800/30 text-center border-t border-slate-100 dark:border-slate-800">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Showing last 50 of {segments.length} segments</p>
        </div>
      )}
    </div>
  );
}
