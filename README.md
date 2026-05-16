# Video Analytics Lab

A professional local-only video analytics platform built with **Next.js**, **TypeScript**, and **Tailwind CSS**. This tool allows you to simulate and analyze student engagement patterns for educational videos without any backend or external tracking services.

## Features

- **Local Video Playback**: Securely play local video files using `URL.createObjectURL`.
- **Engagement Heatmap**: Dynamic timeline visualization highlighting watched, skipped, and repeated sections.
- **Behavioral Insights**: Rule-based detection of student habits (e.g., skipping sections, high-speed watching, incomplete sessions).
- **Live Event Log**: Real-time history of user interactions like Play, Pause, Seek, and Rate Changes.
- **Watch History Feed**: Granular breakdown of every captured watch segment.
- **Session Persistence**: Sessions are saved to `localStorage`, allowing you to return to your work later.
- **Player-Agnostic Architecture**: Built with an adapter pattern to easily support players like TPStreams in the future.

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Analytics Concepts

### Unique vs. Total Watched Time
- **Unique Watched Time**: The total coverage of the video timeline. If a user watches the first 60 seconds, their unique time is 60s. Even if they rewatch that same minute 10 times, the unique time remains 60s.
- **Total Watched Time**: The actual wall-clock time spent watching. Rewatching a 60s segment adds another 60s to the total time.

### Repeat Watched Time
Calculated as `Total Watched Time - Unique Watched Time`. It represents the aggregate "rewatch intensity" of the session.

### Completion Threshold
By default, the app uses a **90% unique watch threshold** to mark a video as "Completed". Seeking to the very end without covering at least 90% of the timeline will trigger a warning that the student did not genuinely complete the content.

### How the Heatmap Works
The video timeline is divided into buckets (10s, 30s, or 60s depending on duration). Each bucket tracks:
- **Skipped**: Zero watch segments in that range.
- **Watched**: At least one full unique coverage.
- **Repeated**: Higher intensity visual for segments covered multiple times.

## Architecture

### Adapter Pattern
The tracker depends on a generic `VideoPlayerAnalyticsAdapter` interface. This allows the core analytics logic to remain stable while switching between:
- **HTML5 Video**: Currently implemented for local files.
- **TPStreams**: Placeholder adapter ready for integration.

### Persistence
Since browser security prevents permanent access to local file paths, the app stores only metadata and analytics. Upon page reload, users are prompted to reselect the source video file to continue playback for an existing session.

## Future Roadmap

- **TPStreams Integration**: Support for secure, encrypted educational video hosting.
- **Supabase/Postgres Backend**: Move from `localStorage` to a proper database for cross-device history.
- **Advanced Insights**: Machine learning models to predict student success based on engagement patterns.
- **Batch Analysis**: Compare engagement across multiple students/sessions.

---
Created as a professional local environment for testing LMS-style analytics.
