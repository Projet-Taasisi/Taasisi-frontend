import React, { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import { useAuth as useAuthHook } from '../hooks/useAuth';
import type { User, UserRoleType } from '../types/auth';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginWithOTP: (phoneNumber: string, otpCode: string) => Promise<void>;
  sendOTP: (phoneNumber: string) => Promise<void>;
  quickLogin: (role: UserRoleType) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  hasRole: (role: string | UserRoleType | (string | UserRoleType)[]) => boolean;
  hasSchoolAccess: (schoolId: number) => boolean;
  isSuperAdmin: boolean;
  error: string | null;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const authHook = useAuthHook();

  const contextValue = {
    ...authHook,
    // Alias pour compatibilité avec l'ancien code
    roleLogin: authHook.quickLogin,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Export du hook direct pour utilisation sans contexte
export { useAuth as useAuthDirect } from '../hooks/useAuth';
