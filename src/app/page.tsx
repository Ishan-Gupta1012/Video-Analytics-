'use client';

import React, { useState, useEffect } from 'react';
import VideoUploader from '@/components/video/VideoUploader';
import VideoAnalyticsPlayer from '@/components/video/VideoAnalyticsPlayer';
import AnalyticsSummaryCards from '@/components/analytics/AnalyticsSummaryCards';
import AnalyticsDashboard from '@/components/analytics/AnalyticsDashboard';
import SessionHistory from '@/components/sessions/SessionHistory';
import { VideoMetadata } from '@/lib/video/types';
import { VideoAnalyticsSummary, WatchSegment } from '@/lib/analytics/types';
import { saveSession, getAllSessions, deleteSession, clearAllSessions } from '@/lib/storage/local-analytics-storage';
import { SavedAnalyticsSession } from '@/lib/storage/types';

export default function Home() {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [metadata, setMetadata] = useState<VideoMetadata | null>(null);
  const [analyticsSummary, setAnalyticsSummary] = useState<VideoAnalyticsSummary | null>(null);
  const [watchSegments, setWatchSegments] = useState<WatchSegment[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isRestored, setIsRestored] = useState(false);
  const [allSessions, setAllSessions] = useState<SavedAnalyticsSession[]>([]);

  // Load sessions on mount
  useEffect(() => {
    refreshSessions();
    const sessions = getAllSessions();
    if (sessions.length > 0) {
      const last = sessions[0];
      setSessionId(last.id);
      setMetadata(last.metadata);
      setAnalyticsSummary(last.summary);
      setWatchSegments(last.segments);
      setIsRestored(true);
    }
  }, []);

  const refreshSessions = () => {
    setAllSessions(getAllSessions());
  };

  const handleVideoUpload = (file: File, meta: VideoMetadata) => {
    const newSessionId = isRestored && sessionId && meta.name === metadata?.name 
      ? sessionId 
      : Math.random().toString(36).substring(2, 15);
    
    setVideoFile(file);
    setMetadata(meta);
    setSessionId(newSessionId);
    
    if (newSessionId !== sessionId) {
      setAnalyticsSummary(null);
      setWatchSegments([]);
    }
    setIsRestored(false);
    refreshSessions();
  };

  const handleClearVideo = () => {
    if (sessionId) deleteSession(sessionId);
    setVideoFile(null);
    setMetadata(null);
    setAnalyticsSummary(null);
    setWatchSegments([]);
    setSessionId(null);
    setIsRestored(false);
    refreshSessions();
  };

  const handleAnalyticsUpdate = (summary: VideoAnalyticsSummary, segments: WatchSegment[]) => {
    setAnalyticsSummary(summary);
    setWatchSegments(segments);
    
    if (sessionId && metadata) {
      saveSession({
        id: sessionId,
        metadata: metadata,
        summary,
        segments,
        createdAt: Date.now(),
        updatedAt: Date.now()
      });
      refreshSessions();
    }
  };

  const handleResetAnalytics = () => {
    setAnalyticsSummary(null);
    setWatchSegments([]);
    if (sessionId) deleteSession(sessionId);
    setIsRestored(false);
    refreshSessions();
  };

  const handleOpenSession = (session: SavedAnalyticsSession) => {
    setSessionId(session.id);
    setMetadata(session.metadata);
    setAnalyticsSummary(session.summary);
    setWatchSegments(session.segments);
    setVideoFile(null); // User must reselect
    setIsRestored(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteSession = (id: string) => {
    deleteSession(id);
    if (sessionId === id) {
      setSessionId(null);
      setMetadata(null);
      setAnalyticsSummary(null);
      setWatchSegments([]);
      setVideoFile(null);
      setIsRestored(false);
    }
    refreshSessions();
  };

  const handleClearAllSessions = () => {
    clearAllSessions();
    setSessionId(null);
    setMetadata(null);
    setAnalyticsSummary(null);
    setWatchSegments([]);
    setVideoFile(null);
    setIsRestored(false);
    refreshSessions();
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50">
      {/* Header */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
            <div>
              <h1 className="text-2xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Video Analytics Lab
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                Test LMS-style student video watch analytics locally
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Local Mode</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Upload + Player */}
          <div className="lg:col-span-8 space-y-8">
            {!videoFile ? (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-10 shadow-xl">
                <div className="max-w-md mx-auto">
                  {isRestored ? (
                    <div className="text-center mb-8 bg-blue-50 dark:bg-blue-900/20 p-6 rounded-2xl border border-blue-100 dark:border-blue-800">
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 dark:text-blue-400">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                      </div>
                      <h2 className="text-xl font-bold mb-2 text-blue-900 dark:text-blue-100">Restore Session?</h2>
                      <p className="text-sm text-blue-700 dark:text-blue-300 mb-4">
                        We found a previous session for <strong>{metadata?.name}</strong>. 
                        Please reselect the file to continue playback.
                      </p>
                      <VideoUploader onVideoUpload={handleVideoUpload} />
                      <button 
                        onClick={() => { setIsRestored(false); setSessionId(null); setMetadata(null); setAnalyticsSummary(null); setWatchSegments([]); }}
                        className="mt-4 text-xs font-bold text-slate-400 hover:text-red-500 uppercase tracking-widest transition-colors"
                      >
                        Start New Project instead
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold mb-3">Get Started</h2>
                        <p className="text-slate-500 dark:text-slate-400">
                          Upload a video to start simulating and analyzing student engagement patterns.
                        </p>
                      </div>
                      <VideoUploader onVideoUpload={handleVideoUpload} />
                    </>
                  )}
                </div>
              </div>
            ) : (
              metadata && (
                <VideoAnalyticsPlayer 
                  videoFile={videoFile} 
                  metadata={metadata} 
                  onClear={handleClearVideo} 
                  onAnalyticsUpdate={handleAnalyticsUpdate}
                  onReset={handleResetAnalytics}
                />
              )
            )}

            {/* Dashboard Below */}
            <div className="pt-4">
              <AnalyticsDashboard summary={analyticsSummary} segments={watchSegments} />
            </div>
          </div>

          {/* Right Column: Analytics Summary */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg uppercase tracking-tight text-slate-400">Analytics Overview</h3>
                {videoFile && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300">
                    LIVE
                  </span>
                )}
              </div>
              <AnalyticsSummaryCards summary={analyticsSummary} />
              
              {/* Extra Tip Card */}
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg shadow-blue-500/20">
                <h4 className="font-bold mb-2 text-sm uppercase tracking-wider">Storage Tip</h4>
                <p className="text-xs text-blue-100 leading-relaxed">
                  Analytics are saved automatically to your browser. You can return to any project later by reselecting the source video.
                </p>
              </div>

              <SessionHistory 
                sessions={allSessions}
                currentSessionId={sessionId}
                onOpen={handleOpenSession}
                onDelete={handleDeleteSession}
                onClearAll={handleClearAllSessions}
              />
            </div>
          </div>

        </div>
      </main>
      
      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-200 dark:border-slate-800 mt-12">
        <p className="text-center text-sm text-slate-400 font-medium">
          &copy; 2026 Video Analytics Lab &bull; Experimental Local Environment
        </p>
      </footer>
    </div>
  );
}
