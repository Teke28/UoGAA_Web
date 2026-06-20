import { create } from 'zustand';
import { ChatSession } from '../types/chat.types';

interface SessionState {
  activeSessionId: string | null;
  sessions: ChatSession[];
  setActiveSessionId: (id: string | null) => void;
  setSessions: (sessions: ChatSession[]) => void;
  addSession: (session: ChatSession) => void;
  renameSessionInStore: (sessionId: string, newTitle: string) => void;
  removeSessionFromStore: (sessionId: string) => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  activeSessionId: localStorage.getItem('uog_active_session_id'),
  sessions: [],
  setActiveSessionId: (id) => {
    if (id) {
      localStorage.setItem('uog_active_session_id', id);
    } else {
      localStorage.removeItem('uog_active_session_id');
    }
    set({ activeSessionId: id });
  },
  setSessions: (sessions) => set({ sessions }),
  addSession: (session) => set((state) => ({ sessions: [session, ...state.sessions] })),
  renameSessionInStore: (sessionId, newTitle) =>
    set((state) => ({
      sessions: state.sessions.map((s) => (s.id === sessionId ? { ...s, title: newTitle } : s)),
    })),
  removeSessionFromStore: (sessionId) =>
    set((state) => ({
      sessions: state.sessions.filter((s) => s.id !== sessionId),
      activeSessionId: state.activeSessionId === sessionId ? null : state.activeSessionId,
    })),
}));
