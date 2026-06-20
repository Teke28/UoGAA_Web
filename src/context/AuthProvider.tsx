import React, { createContext, useContext, useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAuthStore } from '../store/authStore';
import { Toaster } from '../components/ui/Toast';

// Initialize TanStack Query Client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
});

interface AuthContextType {
  isInitializing: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isInitializing, setIsInitializing] = useState(true);
  const { user, accessToken, clearAuth } = useAuthStore();

  useEffect(() => {
    // Perform initial token validity checks
    const initializeAuth = async () => {
      if (accessToken && user) {
        // Here you could mock or perform an actual token check endpoint call like GET /auth/profile/me
        // but since we read from localStorage safely, we let initialization complete.
      } else {
        clearAuth();
      }
      setIsInitializing(false);
    };

    initializeAuth();
  }, [accessToken, user, clearAuth]);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthContext.Provider value={{ isInitializing }}>
        {children}
        <Toaster position="top-right" />
      </AuthContext.Provider>
    </QueryClientProvider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};
