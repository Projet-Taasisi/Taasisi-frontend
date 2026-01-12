import { useState, useEffect, useCallback } from 'react';
import { AuthService } from '../services/AuthService';
import type { User, UserRoleType } from '../types/auth';

interface UseAuthReturn {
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

export const useAuth = (): UseAuthReturn => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true); // Start with loading true
  const [error, setError] = useState<string | null>(null);

  // Initialiser l'utilisateur depuis le stockage local - UNE SEULE FOIS
  useEffect(() => {
    let isMounted = true;
    
    const initializeAuth = async () => {
      if (!isMounted) return;
      
      setLoading(true);
      
      try {
        // D'abord, essayer de récupérer l'utilisateur stocké
        const storedUser = AuthService.getStoredUser();
        const hasValidToken = AuthService.isAuthenticated();
        
        if (storedUser && hasValidToken) {
          if (isMounted) {
            setUser(storedUser);
          }
        } else {
          // Pas d'utilisateur par défaut - forcer la connexion via /login
          if (isMounted) {
            setUser(null);
          }
        }
      } catch (error) {
        console.error('❌ Erreur initialisation auth:', error);
        if (isMounted) {
          setError('Erreur d\'initialisation de l\'authentification');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    initializeAuth();
    
    return () => {
      isMounted = false;
    };
  }, []); // Dépendance vide - s'exécute UNE SEULE FOIS

  // Connexion avec email/password
  const login = useCallback(async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await AuthService.login(email, password);
      setUser(response.user);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur de connexion';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Envoi du code OTP
  const sendOTP = useCallback(async (phoneNumber: string) => {
    setLoading(true);
    setError(null);
    
    try {
      await AuthService.sendOTP(phoneNumber);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur envoi OTP';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Connexion avec OTP
  const loginWithOTP = useCallback(async (phoneNumber: string, otpCode: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await AuthService.verifyOTP(phoneNumber, otpCode);
      setUser(response.user);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Code OTP invalide';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Connexion rapide pour les tests
  const quickLogin = useCallback(async (role: UserRoleType) => {
    setLoading(true);
    setError(null);
    
    try {
      const mockUser = await AuthService.quickLogin(role);
      setUser(mockUser);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur connexion rapide';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Déconnexion
  const logout = useCallback(async () => {
    setLoading(true);
    
    try {
      await AuthService.logout();
      setUser(null);
      setError(null);
    } catch (err) {
      console.error('Erreur lors de la déconnexion:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Rafraîchir les données utilisateur
  const refreshUser = useCallback(async () => {
    if (!AuthService.isAuthenticated()) {
      return;
    }

    setLoading(true);
    
    try {
      const updatedUser = await AuthService.getCurrentUser();
      setUser(updatedUser);
    } catch (err) {
      console.error('Erreur rafraîchissement utilisateur:', err);
      // En cas d'erreur, déconnecter l'utilisateur
      await logout();
    } finally {
      setLoading(false);
    }
  }, [logout]);

  // Vérifier si l'utilisateur a un rôle spécifique
  const hasRole = useCallback((role: string | UserRoleType | (string | UserRoleType)[]): boolean => {
    return AuthService.hasRole(user, role);
  }, [user]);

  // Vérifier l'accès à une école
  const hasSchoolAccess = useCallback((schoolId: number): boolean => {
    return AuthService.hasSchoolAccess(user, schoolId);
  }, [user]);

  // Effacer l'erreur
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Calculer les propriétés dérivées
  const isAuthenticated = !!user && AuthService.isAuthenticated();
  const isSuperAdmin = AuthService.isSuperAdmin(user);

  // Pas de redirection forcée - laisser le routing gérer la navigation

  return {
    user,
    loading,
    isAuthenticated,
    login,
    loginWithOTP,
    sendOTP,
    quickLogin,
    logout,
    refreshUser,
    hasRole,
    hasSchoolAccess,
    isSuperAdmin,
    error,
    clearError,
  };
};
