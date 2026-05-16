import { SavedAnalyticsSession } from './types';

const STORAGE_KEY = 'video_analytics_lab_sessions';

export function saveSession(session: SavedAnalyticsSession) {
  try {
    const existing = localStorage.getItem(STORAGE_KEY);
    const sessions: Record<string, SavedAnalyticsSession> = existing ? JSON.parse(existing) : {};
    
    sessions[session.id] = {
      ...session,
      updatedAt: Date.now()
    };
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  } catch (e) {
    console.error('Failed to save session to localStorage', e);
  }
}

export function getSession(id: string): SavedAnalyticsSession | null {
  try {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (!existing) return null;
    
    const sessions: Record<string, SavedAnalyticsSession> = JSON.parse(existing);
    return sessions[id] || null;
  } catch (e) {
    console.error('Failed to get session from localStorage', e);
    return null;
  }
}

export function getAllSessions(): SavedAnalyticsSession[] {
  try {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (!existing) return [];
    
    const sessions: Record<string, SavedAnalyticsSession> = JSON.parse(existing);
    return Object.values(sessions).sort((a, b) => b.updatedAt - a.updatedAt);
  } catch (e) {
    console.error('Failed to get sessions from localStorage', e);
    return [];
  }
}

export function deleteSession(id: string) {
  try {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (!existing) return;
    
    const sessions: Record<string, SavedAnalyticsSession> = JSON.parse(existing);
    delete sessions[id];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  } catch (e) {
    console.error('Failed to delete session from localStorage', e);
  }
}

export function clearAllSessions() {
  localStorage.removeItem(STORAGE_KEY);
}
