'use client';

import React, { useRef, useState, useEffect } from 'react';
import { VideoMetadata, VideoState } from '@/lib/video/types';
import { formatDuration, formatFileSize } from '@/lib/video/format';
import { VideoTracker } from '@/lib/analytics/video-tracker';
import { VideoAnalyticsSummary, WatchSegment } from '@/lib/analytics/types';
import { Html5VideoAnalyticsAdapter } from '@/lib/player-adapters/html5-video-adapter';

interface VideoAnalyticsPlayerProps {
  videoFile: File;
  metadata: VideoMetadata;
  onClear: () => void;
  onAnalyticsUpdate: (summary: VideoAnalyticsSummary, segments: WatchSegment[]) => void;
  onReset: () => void;
}

export default function VideoAnalyticsPlayer({ videoFile, metadata, onClear, onAnalyticsUpdate, onReset }: VideoAnalyticsPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const trackerRef = useRef<VideoTracker | null>(null);
  const adapterRef = useRef<Html5VideoAnalyticsAdapter | null>(null);
  const [videoUrl, setVideoUrl] = useState<string>('');
  const [state, setState] = useState<VideoState>({
    currentTime: 0,
    duration: metadata.duration,
    isPlaying: false,
    playbackRate: 1,
  });

  useEffect(() => {
    const url = URL.createObjectURL(videoFile);
    setVideoUrl(url);
    
    return () => {
      URL.revokeObjectURL(url);
      if (adapterRef.current) {
        adapterRef.current.destroy();
      }
      trackerRef.current = null;
    };
  }, [videoFile]);

  // Initialize tracker and adapter when video element is ready
  useEffect(() => {
    if (videoRef.current && !trackerRef.current) {
      adapterRef.current = new Html5VideoAnalyticsAdapter(videoRef.current);
      
      trackerRef.current = new VideoTracker(
        adapterRef.current,
        metadata.duration,
        (summary, segments) => {
          onAnalyticsUpdate(summary, segments);
          
          // Update local UI state as well
          if (videoRef.current) {
            setState(prev => ({
              ...prev,
              currentTime: videoRef.current?.currentTime || prev.currentTime,
              isPlaying: !videoRef.current?.paused,
              playbackRate: videoRef.current?.playbackRate || prev.playbackRate
            }));
          }
        }
      );
    }
  }, [metadata.duration, onAnalyticsUpdate]);

  const handlePlaybackRateChange = (rate: number) => {
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
      // Tracker will detect ratechange via adapter
    }
  };

  const handleResetAnalytics = () => {
    if (trackerRef.current) {
      trackerRef.current.reset();
      onReset();
    }
  };

  return (
    <div className="space-y-6">
      <div className="relative rounded-2xl overflow-hidden bg-black aspect-video group">
        <video
          ref={videoRef}
          src={videoUrl || undefined}
          className="w-full h-full"
          controls
        />
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-bold text-lg truncate max-w-[300px]">{metadata.name}</h3>
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
              <span className="font-mono bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-xs">
                {metadata.type}
              </span>
              <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></span>
              <span>{formatFileSize(metadata.size)}</span>
              <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></span>
              <span>{formatDuration(state.currentTime)} / {formatDuration(metadata.duration)}</span>
              <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></span>
              <span>{state.playbackRate}x speed</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
              {[0.5, 1, 1.25, 1.5, 2].map((rate) => (
                <button
                  key={rate}
                  onClick={() => handlePlaybackRateChange(rate)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    state.playbackRate === rate
                      ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-600 dark:text-blue-400'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>
            
            <button
              onClick={onClear}
              className="px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors border border-red-200 dark:border-red-900/30"
            >
              Clear Video
            </button>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={handleResetAnalytics}
            className="w-full py-3 px-4 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-800 text-slate-500 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-all text-sm font-medium"
          >
            Reset Analytics for this Video
          </button>
        </div>
      </div>
    </div>
  );
}
