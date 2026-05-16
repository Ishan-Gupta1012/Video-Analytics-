'use client';

import React, { useCallback, useState } from 'react';
import { VideoMetadata } from '@/lib/video/types';
import { formatFileSize, formatDuration } from '@/lib/video/format';

interface VideoUploaderProps {
  onVideoUpload: (file: File, metadata: VideoMetadata) => void;
}

export default function VideoUploader({ onVideoUpload }: VideoUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processFile = (file: File) => {
    if (!file.type.startsWith('video/')) {
      setError('Please upload a valid video file.');
      return;
    }

    setError(null);
    
    // Create a temporary video element to get duration
    const video = document.createElement('video');
    video.preload = 'metadata';
    video.onerror = () => {
      window.URL.revokeObjectURL(video.src);
      setError('Could not read video metadata. The file might be corrupted or in an unsupported format.');
    };

    video.onloadedmetadata = () => {
      window.URL.revokeObjectURL(video.src);
      if (isNaN(video.duration) || video.duration === 0) {
        setError('Video duration is invalid.');
        return;
      }
      const metadata: VideoMetadata = {
        name: file.name,
        size: file.size,
        type: file.type,
        duration: video.duration,
        lastModified: file.lastModified,
      };
      onVideoUpload(file, metadata);
    };
    video.src = URL.createObjectURL(file);
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  }, [onVideoUpload]);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  return (
    <div className="w-full">
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        className={`relative border-2 border-dashed rounded-xl p-8 transition-all duration-200 flex flex-col items-center justify-center text-center ${
          isDragging 
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
            : 'border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600'
        }`}
      >
        <div className="mb-4 p-4 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
        </div>
        
        <div className="space-y-1">
          <p className="text-lg font-medium">Click to upload or drag and drop</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">MP4, WebM, or OGG video files</p>
        </div>

        <input
          type="file"
          accept="video/*"
          onChange={onFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>
      
      {error && (
        <p className="mt-2 text-sm text-red-500 font-medium">{error}</p>
      )}
    </div>
  );
}
