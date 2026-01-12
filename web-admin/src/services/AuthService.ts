import axios, { type AxiosResponse } from 'axios';
import type { User, UserRoleType } from '../types/auth';

// Configuration de l'API
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
const AUTH_API_URL = `${API_BASE_URL}/api/auth`;

// Interface pour les réponses d'authentification
interface LoginResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  user: User;
}

interface OTPResponse {
  message: string;
  otp_sent: boolean;
}

interface RefreshResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

// Configuration Axios pour l'authentification
const authApiClient = axios.create({
  baseURL: AUTH_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token aux requêtes
authApiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('eduempower_access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Intercepteur pour gérer les erreurs et le refresh token
authApiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const refreshToken = localStorage.getItem('eduempower_refresh_token');
        if (refreshToken) {
          const response = await authApiClient.post('/refresh', {
            refresh_token: refreshToken,
          });
          
          const { access_token } = response.data;
          localStorage.setItem('eduempower_access_token', access_token);
          
          // Retry la requête originale avec le nouveau token
          originalRequest.headers.Authorization = `Bearer ${access_token}`;
          return authApiClient(originalRequest);
        }
      } catch {
        // Refresh failed, redirect to login
        AuthService.logout();
        window.location.href = '/login';
      }
    }
    
    return Promise.reject(error);
  }
);

export class AuthService {
  /**
   * Connexion avec email et mot de passe
   */
  static async login(email: string, password: string): Promise<LoginResponse> {
    try {
      const response: AxiosResponse<LoginResponse> = await authApiClient.post('/login', {
        email: email.trim().toLowerCase(),
        password,
      });
      
      const { access_token, refresh_token, user } = response.data;
      
      // Stocker les tokens
      localStorage.setItem('eduempower_access_token', access_token);
      localStorage.setItem('eduempower_refresh_token', refresh_token);
      localStorage.setItem('eduempower_user', JSON.stringify(user));
      
      return response.data;
    } catch (error) {
      console.error('Erreur de connexion:', error);
      throw new Error(
        axios.isAxiosError(error) && error.response?.data?.message
          ? error.response.data.message
          : 'Erreur de connexion. Vérifiez vos identifiants.'
      );
    }
  }

  /**
   * Envoi du code OTP pour l'authentification mobile
   */
  static async sendOTP(phoneNumber: string): Promise<OTPResponse> {
    try {
      const response: AxiosResponse<OTPResponse> = await authApiClient.post('/otp/send', {
        phone_number: phoneNumber,
      });
      
      return response.data;
    } catch (error) {
      console.error('Erreur envoi OTP:', error);
      throw new Error(
        axios.isAxiosError(error) && error.response?.data?.message
          ? error.response.data.message
          : 'Erreur lors de l\'envoi du code OTP.'
      );
    }
  }

  /**
   * Vérification du code OTP
   */
  static async verifyOTP(phoneNumber: string, otpCode: string): Promise<LoginResponse> {
    try {
      const response: AxiosResponse<LoginResponse> = await authApiClient.post('/otp/verify', {
        phone_number: phoneNumber,
        otp_code: otpCode,
      });
      
      const { access_token, refresh_token, user } = response.data;
      
      // Stocker les tokens
      localStorage.setItem('eduempower_access_token', access_token);
      localStorage.setItem('eduempower_refresh_token', refresh_token);
      localStorage.setItem('eduempower_user', JSON.stringify(user));
      
      return response.data;
    } catch (error) {
      console.error('Erreur vérification OTP:', error);
      throw new Error(
        axios.isAxiosError(error) && error.response?.data?.message
          ? error.response.data.message
          : 'Code OTP invalide ou expiré.'
      );
    }
  }

  /**
   * Récupération du profil utilisateur actuel
   */
  static async getCurrentUser(): Promise<User> {
    try {
      const response: AxiosResponse<User> = await authApiClient.get('/me');
      
      // Mettre à jour les données utilisateur en local
      localStorage.setItem('eduempower_user', JSON.stringify(response.data));
      
      return response.data;
    } catch (error) {
      console.error('Erreur récupération profil:', error);
      throw new Error('Impossible de récupérer le profil utilisateur.');
    }
  }

  /**
   * Refresh du token d'accès
   */
  static async refreshToken(): Promise<string> {
    try {
      const refreshToken = localStorage.getItem('eduempower_refresh_token');
      if (!refreshToken) {
        throw new Error('Aucun refresh token disponible');
      }

      const response: AxiosResponse<RefreshResponse> = await authApiClient.post('/refresh', {
        refresh_token: refreshToken,
      });
      
      const { access_token } = response.data;
      localStorage.setItem('eduempower_access_token', access_token);
      
      return access_token;
    } catch (error) {
      console.error('Erreur refresh token:', error);
      this.logout();
      throw new Error('Session expirée. Veuillez vous reconnecter.');
    }
  }

  /**
   * Déconnexion
   */
  static async logout(): Promise<void> {
    try {
      const refreshToken = localStorage.getItem('eduempower_refresh_token');
      if (refreshToken) {
        await authApiClient.post('/logout', {
          refresh_token: refreshToken,
        });
      }
    } catch (error) {
      console.error('Erreur déconnexion:', error);
    } finally {
      // Nettoyer le stockage local
      localStorage.removeItem('eduempower_access_token');
      localStorage.removeItem('eduempower_refresh_token');
      localStorage.removeItem('eduempower_user');
    }
  }

  /**
   * Vérifier si l'utilisateur est authentifié
   */
  static isAuthenticated(): boolean {
    const token = localStorage.getItem('eduempower_access_token');
    const user = localStorage.getItem('eduempower_user');
    return !!(token && user);
  }

  /**
   * Récupérer l'utilisateur depuis le stockage local
   */
  static getStoredUser(): User | null {
    try {
      const userStr = localStorage.getItem('eduempower_user');
      return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
      console.error('Erreur parsing utilisateur:', error);
      return null;
    }
  }

  /**
   * Récupérer le token d'accès
   */
  static getAccessToken(): string | null {
    return localStorage.getItem('eduempower_access_token');
  }

  /**
   * Vérifier si l'utilisateur a un rôle spécifique
   */
  static hasRole(
    user: User | null, 
    role: string | UserRoleType | (string | UserRoleType)[]
  ): boolean {
    if (!user) return false;

    const rolesToCheck = Array.isArray(role) ? role : [role];

    return rolesToCheck.some(r => {
      if (typeof r === 'number') {
        return user.role === r;
      }
      return user.roles.some(userRole => userRole.nom === r);
    });
  }

  /**
   * Vérifier si l'utilisateur a accès à une école
   */
  static hasSchoolAccess(user: User | null, schoolId: number): boolean {
    return user?.ecoles.some(ecole => ecole.ecole_id === schoolId && ecole.is_active) || false;
  }

  /**
   * Vérifier si l'utilisateur est SUPERADMIN
   */
  static isSuperAdmin(user: User | null): boolean {
    return user?.role === 12; // SUPERADMIN niveau 12
  }

  /**
   * Créer un utilisateur ADMIN_ECOLE par défaut pour le développement
   */
  static createDefaultSuperAdminUser(): User {
    const defaultUser: User = {
      id: 2,
      email: 'admin@ecole.com',
      role: 11, // ADMIN_ECOLE au lieu de SUPERADMIN
      firstName: 'Admin',
      lastName: 'User',
      is_active: true,
      tenant_id: 'ecole-001',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      roles: [{
        id: 2,
        nom: 'ADMIN_ECOLE',
        niveau_hierarchique: 11,
        permissions: [
          { id: 1, nom: 'school_management', resource: 'school', action: 'manage' },
          { id: 2, nom: 'user_management', resource: 'user', action: 'manage' }
        ]
      }],
      ecoles: [{
        id: 1,
        user_id: 2,
        ecole_id: 1,
        role_id: 2,
        is_active: true,
        created_at: new Date().toISOString()
      }]
    };
    
    // Stocker l'utilisateur par défaut
    const mockToken = `default_token_${Date.now()}`;
    localStorage.setItem('eduempower_access_token', mockToken);
    localStorage.setItem('eduempower_refresh_token', `refresh_${mockToken}`);
    localStorage.setItem('eduempower_user', JSON.stringify(defaultUser));
    
    return defaultUser;
  }

  /**
   * Connexion rapide pour les tests (à supprimer en production)
   */
  static async quickLogin(role: UserRoleType): Promise<User> {
    // Mock data pour les tests - à remplacer par vraie authentification
    const mockUsers = {
      12: { // SUPERADMIN
        id: 1,
        email: 'superadmin@eduempower.com',
        role: 12,
        firstName: 'Super',
        lastName: 'Admin',
        is_active: true,
        tenant_id: 'global',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        roles: [{
          id: 1,
          nom: 'SUPERADMIN',
          niveau_hierarchique: 12,
          permissions: [
            { id: 10, nom: 'all', resource: 'all', action: 'all' }
          ] // Toutes les permissions
        }],
        ecoles: [] // Accès global
      },
      11: { // ADMIN_ECOLE
        id: 2,
        email: 'admin@ecole.com',
        role: 11,
        firstName: 'Admin',
        lastName: 'École',
        is_active: true,
        tenant_id: 'ecole-1',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        roles: [{
          id: 2,
          nom: 'ADMIN_ECOLE',
          niveau_hierarchique: 11,
          permissions: [
            { id: 1, nom: 'school_management', resource: 'school', action: 'manage' },
            { id: 2, nom: 'user_management', resource: 'user', action: 'manage' }
          ]
        }],
        ecoles: [{
          id: 1,
          user_id: 2,
          ecole_id: 1,
          role_id: 2,
          is_active: true,
          created_at: new Date().toISOString()
        }]
      },
      // Ajouter d'autres rôles selon les besoins...
    } as Partial<Record<UserRoleType, User>>;

    const mockUser = mockUsers[role];
    if (!mockUser) {
      throw new Error(`Rôle ${role} non configuré pour les tests`);
    }

    // Simuler les tokens
    const mockToken = `mock_token_${role}_${Date.now()}`;
    localStorage.setItem('eduempower_access_token', mockToken);
    localStorage.setItem('eduempower_refresh_token', `refresh_${mockToken}`);
    localStorage.setItem('eduempower_user', JSON.stringify(mockUser));

    return mockUser;
  }
}

export default AuthService;
