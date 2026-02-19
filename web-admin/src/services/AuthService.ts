import axios, { type AxiosResponse } from "axios";
import type { User, UserRoleType } from "../types/auth";

// ============================================================================
// Configuration
// ============================================================================

// Connexion directe au Auth Service (port 8001) pour éviter le 503 du gateway proxy
// Le gateway proxie vers auth-service:8001 via Docker DNS, ce qui peut échouer
// En se connectant directement, on utilise le port exposé localhost:8001
const AUTH_SERVICE_URL = import.meta.env.VITE_API_URL || "http://localhost:8001";
const AUTH_API_URL = AUTH_SERVICE_URL; // Routes auth sont à la racine du service (/connexion/mot-de-passe, /deconnexion, etc.)

// Mode démo pour le développement sans backend
const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === "true";

// Clés de stockage unifiées (alignées avec client.ts)
const STORAGE_KEYS = {
  ACCESS_TOKEN: "access_token",
  REFRESH_TOKEN: "refresh_token",
  USER: "user",
  TENANT_ID: "tenant_id",
} as const;

// ============================================================================
// Interfaces
// ============================================================================

interface LoginResponse {
  jeton_acces: string;
  jeton_actualisation: string;
  type_jeton: string;
  expiration_jeton_acces: string;
  utilisateur: {
    uuid: string;
    nom_utilisateur: string;
    prenom: string | null;
    nom: string | null;
    nom_complet: string;
    roles: string[];
  };
}

interface OTPResponse {
  message: string;
  otp_sent: boolean;
}

interface FrenchRefreshResponse {
  jeton_acces: string;
  jeton_actualisation?: string;
  type_jeton: string;
  expiration_jeton_acces: string;
}

// ============================================================================
// Client Axios pour l'authentification
// ============================================================================

const authApiClient = axios.create({
  baseURL: AUTH_API_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Intercepteur pour ajouter le token et le tenant aux requêtes
authApiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // IMPORTANT: X-Tenant-ID est requis pour l'authentification
  // Utiliser le tenant stocké ou 'public' par défaut
  const tenantId = localStorage.getItem(STORAGE_KEYS.TENANT_ID) || "public";
  config.headers["X-Tenant-ID"] = tenantId;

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
        const refreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
        if (refreshToken) {
          // Utiliser axios direct pour éviter l'intercepteur de boucle
          const response = await axios.post(`${AUTH_API_URL}/jeton/actualiser`, {
            jeton_actualisation: refreshToken,
          });

          const { jeton_acces, jeton_actualisation } = response.data;
          localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, jeton_acces);
          if (jeton_actualisation) {
            localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, jeton_actualisation);
          }

          originalRequest.headers.Authorization = `Bearer ${jeton_acces}`;
          return authApiClient(originalRequest);
        }
      } catch {
        // Refresh failed, redirect to login
        AuthService.logout();
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

// ============================================================================
// Service d'Authentification
// ============================================================================

export class AuthService {
  /**
   * Mappe les données utilisateur du backend vers le modèle frontend
   */
  private static mapBackendUserToFrontend(backendUser: any): User {
    return {
      ...backendUser,
      firstName: backendUser.firstName || backendUser.prenom || "",
      lastName: backendUser.lastName || backendUser.nom || "",
      email: backendUser.email || backendUser.nom_utilisateur || "",
    };
  }

  /**
   * Connexion avec email (nom_utilisateur) et mot de passe
   */
  static async login(
    email: string,
    password: string
  ): Promise<{ access_token: string; refresh_token: string; user: User }> {
    try {
      const response: AxiosResponse<LoginResponse> = await authApiClient.post(
        "/connexion/mot-de-passe",
        {
          nom_utilisateur: email.trim().toLowerCase(),
          mot_de_passe: password,
        }
      );

      const { jeton_acces, jeton_actualisation, utilisateur } = response.data;

      // Mapper l'utilisateur backend vers le format frontend
      const user: User = {
        id: 0,
        email: utilisateur.nom_utilisateur,
        firstName: utilisateur.prenom || "",
        lastName: utilisateur.nom || "",
        role: utilisateur.roles.includes("super_administrateur") ? 12 : 11,
        is_active: true,
        tenant_id: "public",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        roles: utilisateur.roles.map((r: string, index: number) => ({
          id: index + 1,
          nom: r,
          niveau_hierarchique: r === "super_administrateur" ? 12 : 11,
          permissions: [],
        })),
        ecoles: [],
      };

      // Stocker les tokens avec les clés unifiées
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, jeton_acces);
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, jeton_actualisation);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));

      // Stocker le tenant_id si présent
      if (user.tenant_id) {
        localStorage.setItem(STORAGE_KEYS.TENANT_ID, user.tenant_id);
      }

      return { access_token: jeton_acces, refresh_token: jeton_actualisation, user };
    } catch (error) {
      console.error("Erreur de connexion:", error);
      throw new Error(
        axios.isAxiosError(error) && error.response?.data?.detail
          ? error.response.data.detail
          : "Erreur de connexion. Vérifiez vos identifiants."
      );
    }
  }


  /**
   * Envoi du code OTP pour l'authentification mobile
   */
  static async sendOTP(phoneNumber: string): Promise<OTPResponse> {
    try {
      const response: AxiosResponse<OTPResponse> = await authApiClient.post(
        "/otp/send",
        {
          phone_number: phoneNumber,
        }
      );

      return response.data;
    } catch (error) {
      console.error("Erreur envoi OTP:", error);
      throw new Error(
        axios.isAxiosError(error) && error.response?.data?.message
          ? error.response.data.message
          : "Erreur lors de l'envoi du code OTP."
      );
    }
  }

  /**
   * Vérification du code OTP
   */
  static async verifyOTP(
    phoneNumber: string,
    otpCode: string
  ): Promise<LoginResponse & { user: User }> {
    try {
      const response: AxiosResponse<LoginResponse> = await authApiClient.post(
        "/otp/verify",
        {
          phone_number: phoneNumber,
          otp_code: otpCode,
        }
      );

      const { jeton_acces, jeton_actualisation, utilisateur } = response.data;
      const user = this.mapBackendUserToFrontend(utilisateur);

      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, jeton_acces);
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, jeton_actualisation);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));

      if (user.tenant_id) {
        localStorage.setItem(STORAGE_KEYS.TENANT_ID, user.tenant_id);
      }

      return { ...response.data, user };
    } catch (error) {
      console.error("Erreur vérification OTP:", error);
      throw new Error(
        axios.isAxiosError(error) && error.response?.data?.message
          ? error.response.data.message
          : "Code OTP invalide ou expiré."
      );
    }
  }

  /**
   * Récupération du profil utilisateur actuel
   */
  static async getCurrentUser(): Promise<User> {
    try {
      const response: AxiosResponse<any> = await authApiClient.get("/me"); // Le préfixe /api/auth est déjà dans la baseUrl
      const backendUser = response.data;

      // Mapper les champs si nécessaire (le backend renvoie souvent utilisateur: { ... })
      const userData = backendUser.utilisateur || backendUser;
      const user = this.mapBackendUserToFrontend(userData);

      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));

      return user;
    } catch (error) {
      console.error("Erreur récupération profil:", error);
      throw new Error("Impossible de récupérer le profil utilisateur.");
    }
  }

  /**
   * Met à jour le profil utilisateur
   */
  static async updateProfile(userId: number, data: any): Promise<User> {
    try {
      // Préparer les données pour le backend (mappage frontend -> backend)
      const backendData = {
        prenom: data.firstName,
        nom: data.lastName,
        email: data.email,
        numero_telephone: data.phone,
        mot_de_passe: data.password
      };

      const response = await authApiClient.put(`/users/${userId}`, backendData);
      const updatedBackendUser = response.data;
      
      const user = this.mapBackendUserToFrontend(updatedBackendUser);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));

      return user;
    } catch (error) {
      console.error("Erreur mise à jour profil:", error);
      throw new Error(
        axios.isAxiosError(error) && error.response?.data?.detail
          ? error.response.data.detail
          : "Erreur lors de la mise à jour du profil."
      );
    }
  }

  /**
   * Refresh du token d'accès
   */
  static async refreshToken(): Promise<string> {
    try {
      const refreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
      if (!refreshToken) {
        throw new Error("Aucun refresh token disponible");
      }

      const response: AxiosResponse<FrenchRefreshResponse> = await authApiClient.post(
        "/jeton/actualiser",
        {
          jeton_actualisation: refreshToken,
        }
      );

      const { jeton_acces, jeton_actualisation } = response.data;
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, jeton_acces);

      if (jeton_actualisation) {
        localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, jeton_actualisation);
      }

      return jeton_acces;
    } catch (error) {
      console.error("Erreur refresh token:", error);
      this.logout();
      throw new Error("Session expirée. Veuillez vous reconnecter.");
    }
  }

  /**
   * Déconnexion
   */
  static async logout(): Promise<void> {
    try {
      const refreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
      if (refreshToken) {
        await authApiClient.post("/deconnexion", {
          jeton_actualisation: refreshToken,
        });
      }
    } catch (error) {
      console.error("Erreur déconnexion:", error);
    } finally {
      // Nettoyer le stockage local
      localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
      localStorage.removeItem(STORAGE_KEYS.TENANT_ID);
    }
  }

  /**
   * Vérifier si l'utilisateur est authentifié
   */
  static isAuthenticated(): boolean {
    const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
    const user = localStorage.getItem(STORAGE_KEYS.USER);
    return !!(token && user);
  }

  /**
   * Récupérer l'utilisateur depuis le stockage local
   */
  static getStoredUser(): User | null {
    try {
      const userStr = localStorage.getItem(STORAGE_KEYS.USER);
      return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
      console.error("Erreur parsing utilisateur:", error);
      return null;
    }
  }

  /**
   * Récupérer le token d'accès
   */
  static getAccessToken(): string | null {
    return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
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

    return rolesToCheck.some((r) => {
      if (typeof r === "number") {
        return user.role === r;
      }
      return user.roles.some((userRole) => userRole.nom === r);
    });
  }

  /**
   * Vérifier si l'utilisateur a accès à une école
   */
  static hasSchoolAccess(user: User | null, schoolId: number): boolean {
    return (
      user?.ecoles.some(
        (ecole) => ecole.ecole_id === schoolId && ecole.is_active
      ) || false
    );
  }

  /**
   * Vérifier si l'utilisateur est SUPERADMIN
   */
  static isSuperAdmin(user: User | null): boolean {
    return user?.role === 12; // SUPERADMIN niveau 12
  }

  /**
   * Connexion rapide pour les tests et le mode démo
   */
  static async quickLogin(role: UserRoleType): Promise<User> {
    if (DEMO_MODE) {
      return this.mockLogin(role);
    }

    // En mode réel, on ne fait pas de mock fallback si non spécifié
    throw new Error(
      "Le mode démo est désactivé. Veuillez utiliser le formulaire de connexion."
    );
  }

  /**
   * Login mock pour le développement
   */
  private static mockLogin(role: UserRoleType): User {
    const mockUsers: Partial<Record<UserRoleType, User>> = {
      12: {
        // SUPERADMIN
        id: 1,
        email: "superadmin@eduempower.com",
        role: 12,
        firstName: "Super",
        lastName: "Admin",
        is_active: true,
        tenant_id: "global",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        roles: [
          {
            id: 1,
            nom: "SUPERADMIN",
            niveau_hierarchique: 12,
            permissions: [
              { id: 10, nom: "all", resource: "all", action: "all" },
            ],
          },
        ],
        ecoles: [],
      },
      11: {
        // ADMIN_ECOLE
        id: 2,
        email: "admin@ecole.com",
        role: 11,
        firstName: "Admin",
        lastName: "École",
        is_active: true,
        tenant_id: "ecole-1",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        roles: [
          {
            id: 2,
            nom: "ADMIN_ECOLE",
            niveau_hierarchique: 11,
            permissions: [
              {
                id: 1,
                nom: "school_management",
                resource: "school",
                action: "manage",
              },
              {
                id: 2,
                nom: "user_management",
                resource: "user",
                action: "manage",
              },
            ],
          },
        ],
        ecoles: [
          {
            id: 1,
            user_id: 2,
            ecole_id: 1,
            role_id: 2,
            is_active: true,
            created_at: new Date().toISOString(),
          },
        ],
      },
    };

    const mockUser = mockUsers[role];
    if (!mockUser) {
      throw new Error(`Rôle ${role} non configuré pour les tests`);
    }

    // Simuler les tokens
    const mockToken = `mock_token_${role}_${Date.now()}`;
    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, mockToken);
    localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, `refresh_${mockToken}`);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(mockUser));

    if (mockUser.tenant_id) {
      localStorage.setItem(STORAGE_KEYS.TENANT_ID, mockUser.tenant_id);
    }

    return mockUser;
  }
}

export default AuthService;
export { STORAGE_KEYS };
