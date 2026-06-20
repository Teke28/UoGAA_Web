import { create } from 'zustand';
import { User } from '../types/auth.types';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  setAuth: (user: User, accessToken: string, refreshToken: string) => void;
  updateUser: (user: Partial<User>) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => {
  // Try to load initial state from localStorage
  const storedUser = localStorage.getItem('uog_user');
  const storedAccess = localStorage.getItem('uog_access_token');
  const storedRefresh = localStorage.getItem('uog_refresh_token');

  let user: User | null = null;
  if (storedUser) {
    try {
      user = JSON.parse(storedUser);
    } catch {
      localStorage.removeItem('uog_user');
    }
  }

  return {
    user,
    accessToken: storedAccess,
    refreshToken: storedRefresh,
    isAuthenticated: !!storedAccess,
    setAuth: (newUser, accessToken, refreshToken) => {
      localStorage.setItem('uog_user', JSON.stringify(newUser));
      localStorage.setItem('uog_access_token', accessToken);
      localStorage.setItem('uog_refresh_token', refreshToken);
      set({ user: newUser, accessToken, refreshToken, isAuthenticated: true });
    },
    updateUser: (updatedFields) => {
      set((state) => {
        if (!state.user) return state;
        const updatedUser = { ...state.user, ...updatedFields };
        localStorage.setItem('uog_user', JSON.stringify(updatedUser));
        return { user: updatedUser };
      });
    },
    clearAuth: () => {
      localStorage.removeItem('uog_user');
      localStorage.removeItem('uog_access_token');
      localStorage.removeItem('uog_refresh_token');
      set({ user: null, accessToken: null, refreshToken: null, isAuthenticated: false });
    },
  };
});
