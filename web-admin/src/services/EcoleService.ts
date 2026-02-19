/**
 * 🇨🇩 ECOLE SERVICE - APIs Backend SuperAdmin RDC
 * 
 * Service dédié aux opérations sur les écoles (tenants) du SaaS Taasisi.
 * Ce service correspond aux endpoints implémentés dans le backend Python :
 * - GET /api/superadmin/ecoles
 * - POST /api/superadmin/ecoles
 * - GET /api/superadmin/ecoles/{id}
 * - POST /api/superadmin/ecoles/{id}/suspendre
 * - POST /api/superadmin/ecoles/{id}/reactiver
 * - POST /api/superadmin/impersonate
 * - GET /api/superadmin/dashboard
 * 
 * @author Taasisi Team
 * @version 1.0.0
 */

import axios, { type AxiosResponse, type AxiosInstance } from 'axios';
import type {
  Ecole,
  EcoleCreateInput,
  EcoleCreateResponse,
  EcoleListResponse,
  EcoleDetailResponse,
  EcoleFilters,
  ImpersonateRequest,
  ImpersonateResponse,
  ImpersonationState,
  DashboardSuperAdmin,
  Abonnement,
  Paiement,
  AuditLogListResponse,
  AuditLogFilters,
  Broadcast,
  BroadcastCreate,
  BroadcastListResponse,
  BroadcastResponse,
  ChangePasswordRequest,
  ChangePasswordResponse,
  PromotionEssaiGratuitRequest,
  PromotionEssaiGratuitResponse,
} from '../types/superadmin';

// =============================================================================
// CONFIGURATION
// =============================================================================

/**
 * URL de base de l'API Gateway.
 * En développement, utilise le proxy Vite.
 * En production, utilise la variable d'environnement.
 */
const API_BASE_URL = import.meta.env.VITE_GATEWAY_URL || import.meta.env.VITE_API_URL || '';

/**
 * URL de l'API SuperAdmin sur le service auth.
 * Le chemin correspond au routeur FastAPI : /api/superadmin
 */
const SUPERADMIN_API_URL = `${API_BASE_URL}/api/auth/superadmin`;

// =============================================================================
// CLIENT AXIOS CONFIGURÉ
// =============================================================================

/**
 * Client Axios dédié aux appels SuperAdmin.
 * Inclut le token d'authentification automatiquement.
 */
const createApiClient = (): AxiosInstance => {
  const client = axios.create({
    baseURL: SUPERADMIN_API_URL,
    timeout: 30000,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  // Intercepteur pour ajouter le token JWT
  client.interceptors.request.use((config) => {
    // Vérifie si on est en mode impersonnalisation
    const impersonationToken = sessionStorage.getItem('impersonation_token');
    const regularToken = localStorage.getItem('access_token');
    
    // Utilise le token d'impersonnalisation si disponible, sinon le token régulier
    const token = impersonationToken || regularToken;
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  // Intercepteur pour gérer les erreurs d'authentification
  client.interceptors.response.use(
    (response) => response,
    async (error) => {
      if (error.response?.status === 401) {
        // Token expiré - nettoyer et rediriger
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        sessionStorage.removeItem('impersonation_token');
        window.location.href = '/login';
      }
      return Promise.reject(error);
    }
  );

  return client;
};

const apiClient = createApiClient();

// =============================================================================
// ECOLE SERVICE - Gestion des Écoles (Tenants)
// =============================================================================

export const EcoleService = {
  /**
   * 📋 Récupère la liste paginée des écoles avec filtres.
   * 
   * Endpoint: GET /api/superadmin/ecoles
   * 
   * @param filters - Paramètres de filtrage et pagination
   * @returns Liste paginée des écoles
   */
  async getAll(filters?: EcoleFilters): Promise<EcoleListResponse> {
    const params = {
      page: filters?.page || 1,
      limit: filters?.limit || 20,
      province: filters?.province,
      statut: filters?.statut,
      pack: filters?.pack,
      recherche: filters?.recherche,
      tri: filters?.tri,
      ordre: filters?.ordre,
    };

    // Nettoyer les paramètres undefined
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([, v]) => v !== undefined)
    );

    const response: AxiosResponse<EcoleListResponse> = await apiClient.get('/ecoles', {
      params: cleanParams,
    });
    return response.data;
  },

  /**
   * 🔍 Récupère les détails complets d'une école.
   * 
   * Endpoint: GET /api/superadmin/ecoles/{id}
   * 
   * @param id - ID de l'école (UUID ou numérique)
   * @returns Détails complets avec abonnement et paiements
   */
  async getById(id: string | number): Promise<EcoleDetailResponse> {
    const response: AxiosResponse<EcoleDetailResponse> = await apiClient.get(`/ecoles/${id}`);
    return response.data;
  },

  /**
   * ➕ Crée une nouvelle école (provisioning complet).
   * 
   * Endpoint: POST /api/superadmin/ecoles
   * 
   * Cette opération crée :
   * - L'école (tenant)
   * - L'utilisateur admin de l'école
   * - L'abonnement initial
   * - Envoie les notifications (SMS, Email, WhatsApp)
   * 
   * @param data - Données de création
   * @returns École créée avec admin et notifications
   */
  async create(data: EcoleCreateInput): Promise<EcoleCreateResponse> {
    const response: AxiosResponse<EcoleCreateResponse> = await apiClient.post('/ecoles', data);
    return response.data;
  },

  /**
   * ✏️ Met à jour les informations d'une école.
   * 
   * Endpoint: PUT /api/superadmin/ecoles/{id}
   * 
   * @param id - ID de l'école
   * @param data - Données à mettre à jour
   * @returns École mise à jour
   */
  async update(id: string | number, data: Partial<EcoleCreateInput>): Promise<Ecole> {
    const response: AxiosResponse<Ecole> = await apiClient.put(`/ecoles/${id}`, data);
    return response.data;
  },

  /**
   * ⛔ Suspend une école (accès coupé immédiatement).
   * 
   * Endpoint: POST /api/superadmin/ecoles/{id}/suspendre
   * 
   * Actions effectuées :
   * - Statut passé à "suspendu"
   * - Tous les utilisateurs de l'école ne peuvent plus se connecter
   * - Notification envoyée à l'admin de l'école
   * - Audit log créé
   * 
   * @param id - ID de l'école à suspendre
   * @param raison - Raison de la suspension (ex: "Impayé depuis 2 mois")
   * @returns École suspendue
   */
  async suspendre(id: string | number, raison: string): Promise<Ecole> {
    const response: AxiosResponse<Ecole> = await apiClient.post(`/ecoles/${id}/suspendre`, {
      raison,
    });
    return response.data;
  },

  /**
   * ✅ Réactive une école suspendue.
   * 
   * Endpoint: POST /api/superadmin/ecoles/{id}/reactiver
   * 
   * Actions effectuées :
   * - Statut passé à "actif"
   * - Accès restauré pour tous les utilisateurs
   * - Notification envoyée à l'admin
   * - Audit log créé
   * 
   * @param id - ID de l'école à réactiver
   * @param raison - Raison de la réactivation (ex: "Paiement reçu")
   * @returns École réactivée
   */
  async reactiver(id: string | number, raison: string): Promise<Ecole> {
    const response: AxiosResponse<Ecole> = await apiClient.post(`/ecoles/${id}/reactiver`, {
      raison,
    });
    return response.data;
  },

  /**
   * 🗑️ Supprime définitivement une école.
   * 
   * Endpoint: DELETE /api/superadmin/ecoles/{id}
   * 
   * ⚠️ Action irréversible ! Requiert le niveau MASTER.
   * 
   * @param id - ID de l'école
   * @param motDePasseMaster - Mot de passe du compte Master pour confirmation
   */
  async supprimer(id: string | number, motDePasseMaster: string): Promise<void> {
    await apiClient.delete(`/ecoles/${id}`, {
      data: { mot_de_passe_master: motDePasseMaster },
    });
  },
};

// =============================================================================
// IMPERSONATION SERVICE - Log-in As
// =============================================================================

/**
 * Clés de stockage pour l'impersonnalisation.
 */
const IMPERSONATION_KEYS = {
  TOKEN: 'impersonation_token',
  ORIGINAL_TOKEN: 'original_token',
  STATE: 'impersonation_state',
} as const;

export const ImpersonationService = {
  /**
   * 🔄 Démarre une session d'impersonnalisation.
   * 
   * Endpoint: POST /api/superadmin/impersonate
   * 
   * Permet à un SuperAdmin de se connecter en tant qu'admin d'école
   * pour le support technique.
   * 
   * @param request - Données de la requête
   * @returns Token et infos de l'impersonnalisation
   */
  async start(request: ImpersonateRequest): Promise<ImpersonateResponse> {
    const response: AxiosResponse<ImpersonateResponse> = await apiClient.post('/impersonate', {
      ecole_id: request.ecole_id,
      raison: request.raison,
      duree_minutes: request.duree_minutes || 30,
    });

    const data = response.data;

    // Sauvegarder le token original
    const currentToken = localStorage.getItem('access_token');
    if (currentToken) {
      sessionStorage.setItem(IMPERSONATION_KEYS.ORIGINAL_TOKEN, currentToken);
    }

    // Stocker le token d'impersonnalisation
    sessionStorage.setItem(IMPERSONATION_KEYS.TOKEN, data.token_impersonnalisation);

    // Stocker l'état complet
    const state: ImpersonationState = {
      isImpersonating: true,
      originalToken: currentToken || undefined,
      impersonationToken: data.token_impersonnalisation,
      ecoleNom: data.ecole_info.nom,
      expiresAt: data.expires_at,
      raison: request.raison,
    };
    sessionStorage.setItem(IMPERSONATION_KEYS.STATE, JSON.stringify(state));

    return data;
  },

  /**
   * ⏹️ Termine la session d'impersonnalisation.
   * 
   * Restaure le token original du SuperAdmin.
   */
  end(): void {
    // Restaurer le token original
    const originalToken = sessionStorage.getItem(IMPERSONATION_KEYS.ORIGINAL_TOKEN);
    if (originalToken) {
      localStorage.setItem('access_token', originalToken);
    }

    // Nettoyer les données d'impersonnalisation
    sessionStorage.removeItem(IMPERSONATION_KEYS.TOKEN);
    sessionStorage.removeItem(IMPERSONATION_KEYS.ORIGINAL_TOKEN);
    sessionStorage.removeItem(IMPERSONATION_KEYS.STATE);
  },

  /**
   * 📊 Récupère l'état actuel de l'impersonnalisation.
   */
  getState(): ImpersonationState | null {
    const stateStr = sessionStorage.getItem(IMPERSONATION_KEYS.STATE);
    if (stateStr) {
      try {
        return JSON.parse(stateStr);
      } catch {
        // JSON invalide, retourner état par défaut
      }
    }
    return null;
  },

  /**
   * ✅ Vérifie si une session d'impersonnalisation est active.
   */
  isActive(): boolean {
    const state = this.getState();
    if (!state || !state.isImpersonating || !state.expiresAt) {
      return false;
    }
    // Vérifier si le token n'est pas expiré
    return new Date(state.expiresAt) > new Date();
  },

  /**
   * ⏱️ Retourne le temps restant en secondes.
   */
  getRemainingTime(): number {
    const state = this.getState();
    if (!state || !state.expiresAt) return 0;
    
    const remaining = new Date(state.expiresAt).getTime() - Date.now();
    return Math.max(0, Math.floor(remaining / 1000));
  },
};

// =============================================================================
// DASHBOARD SERVICE - KPIs Globaux
// =============================================================================

export const DashboardService = {
  /**
   * 📊 Récupère les KPIs globaux du dashboard SuperAdmin.
   * 
   * Endpoint: GET /api/superadmin/dashboard
   * 
   * Le backend renvoie une réponse imbriquée (kpis, croissance, alertes, etc.)
   * On la transforme en structure plate pour compatibilité avec le frontend.
   * 
   * @returns Statistiques globales du SaaS (aplaties)
   */
  async getStats(): Promise<DashboardSuperAdmin> {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const response: AxiosResponse<any> = await apiClient.get('/dashboard');
    const data = response.data;

    // Le backend peut renvoyer soit une structure plate, soit imbriquée
    // On gère les deux cas pour robustesse
    const kpis = data.kpis || data;
    const croissance = data.croissance || {};
    const alertes = data.alertes || {};

    return {
      total_ecoles: kpis.total_ecoles ?? 0,
      ecoles_actives: kpis.ecoles_actives ?? 0,
      ecoles_suspendues: kpis.ecoles_suspendues ?? 0,
      ecoles_en_attente: kpis.ecoles_en_attente ?? 0,
      total_eleves: kpis.total_eleves ?? 0,
      total_enseignants: kpis.total_enseignants ?? 0,
      revenu_mensuel_devise: 'USD',
      revenu_mensuel_usd: kpis.mrr_usd ?? 0,
      abonnements_expirant_7j: alertes.abonnements_expirent_7j ?? 0,
      abonnements_expirant_30j: 0,
      abonnements_expirant_bientot: alertes.abonnements_expirent_7j ?? 0,
      paiements_en_attente: alertes.tickets_support_ouverts ?? 0,
      taux_croissance_mensuel: croissance.revenus_mois_percent ?? 0,
      impaye_total: 0,
      ecoles_par_province: (data.repartition_geographique || []).reduce(
        (acc: Record<string, number>, item: { province: string; ecoles: number }) => {
          acc[item.province] = item.ecoles;
          return acc;
        },
        {} as Record<string, number>
      ),
      ecoles_par_pack: data.ecoles_par_pack || {},
      croissance_mensuelle_pourcent: croissance.revenus_mois_percent ?? 0,
      alertes: [],
    };
  },
};

// =============================================================================
// ABONNEMENT SERVICE - Gestion des Abonnements
// =============================================================================

export const AbonnementService = {
  /**
   * 📋 Récupère tous les abonnements.
   */
  async getAll(params?: {
    page?: number;
    limit?: number;
    statut?: string;
    pack?: string;
  }): Promise<{ abonnements: Abonnement[]; total: number }> {
    const response: AxiosResponse = await apiClient.get('/abonnements', { params });
    return response.data;
  },

  /**
   * ✏️ Modifie un abonnement.
   */
  async update(ecoleId: string | number, data: Partial<Abonnement>): Promise<Abonnement> {
    const response: AxiosResponse<Abonnement> = await apiClient.put(`/abonnements/${ecoleId}`, data);
    return response.data;
  },
};

// =============================================================================
// PAIEMENT SERVICE - Historique des Paiements
// =============================================================================

export const PaiementService = {
  /**
   * 📋 Récupère l'historique des paiements.
   */
  async getAll(params?: {
    page?: number;
    limit?: number;
    ecole_id?: number;
    statut?: string;
  }): Promise<{ paiements: Paiement[]; total: number }> {
    const response: AxiosResponse = await apiClient.get('/paiements', { params });
    return response.data;
  },

  /**
   * ➕ Enregistre un nouveau paiement.
   */
  async create(data: {
    ecole_id: number;
    montant: number;
    devise: 'USD' | 'CDF';
    mode_paiement: string;
    reference_transaction: string;
    notes?: string;
  }): Promise<Paiement> {
    const response: AxiosResponse<Paiement> = await apiClient.post('/paiements', data);
    return response.data;
  },

  /**
   * ✅ Confirme un paiement en attente.
   */
  async confirmer(id: number): Promise<Paiement> {
    const response: AxiosResponse<Paiement> = await apiClient.post(`/paiements/${id}/confirmer`);
    return response.data;
  },
};

// =============================================================================
// AUDIT LOG SERVICE - Logs d'Audit
// =============================================================================

export const AuditLogService = {
  /**
   * 📋 Récupère les logs d'audit.
   * 
   * Endpoint: GET /api/superadmin/audit-logs
   */
  async getAll(filters?: AuditLogFilters): Promise<AuditLogListResponse> {
    const response: AxiosResponse<AuditLogListResponse> = await apiClient.get('/audit-logs', {
      params: filters,
    });
    return response.data;
  },
};

// =============================================================================
// BROADCAST SERVICE - Communication de Masse
// =============================================================================

export const BroadcastService = {
  /**
   * 📤 Envoie un broadcast à toutes les écoles.
   * 
   * Endpoint: POST /api/superadmin/broadcasts
   */
  async send(data: BroadcastCreate): Promise<BroadcastResponse> {
    const response: AxiosResponse<BroadcastResponse> = await apiClient.post('/broadcasts', data);
    return response.data;
  },

  /**
   * 📋 Récupère l'historique des broadcasts.
   */
  async getHistory(): Promise<Broadcast[]> {
    const response: AxiosResponse<BroadcastListResponse> = await apiClient.get('/broadcasts');
    // Le backend renvoie { total: X, broadcasts: [...] } avec des champs différents
    // On mappe contenu -> message et date_creation -> date_envoi pour compatibilité UI
    return (response.data.broadcasts || []).map(b => ({
      ...b,
      message: (b as any).contenu || b.message,
      date_envoi: (b as any).date_creation || b.date_envoi,
      // Forcer statut envoyé pour l'historique si non spécifié
      statut: b.statut || 'envoye'
    }));
  },
};

// =============================================================================
// TEAM SERVICE - Gestion de l'Équipe SuperAdmin
// =============================================================================

/**
 * Types pour la gestion d'équipe
 */
export interface TeamMember {
  id: number;
  email: string;
  prenom: string;
  nom: string;
  nom_complet: string;
  niveau: 'LEVEL_MASTER' | 'LEVEL_CTO' | 'LEVEL_BACKEND' | 'LEVEL_DEVOPS' | 'LEVEL_FRONTEND';
  est_actif: boolean;
  cree_le: string;
  derniere_action?: string;
  note_interne?: string;
}

export interface TeamMemberCreate {
  email: string;
  prenom: string;
  nom: string;
  niveau: 'LEVEL_MASTER' | 'LEVEL_CTO' | 'LEVEL_BACKEND' | 'LEVEL_DEVOPS' | 'LEVEL_FRONTEND';
  telephone?: string;
  note_interne?: string;
}

export interface TeamMemberUpdate {
  niveau?: 'LEVEL_MASTER' | 'LEVEL_CTO' | 'LEVEL_BACKEND' | 'LEVEL_DEVOPS' | 'LEVEL_FRONTEND';
  est_actif?: boolean;
  note_interne?: string;
}

export interface TeamListResponse {
  success: boolean;
  membres: TeamMember[];
  total: number;
  par_niveau: Record<string, number>;
}

export interface TeamCreateResponse {
  success: boolean;
  message: string;
  membre: TeamMember;
  mot_de_passe_temporaire: string;
}

export const TeamService = {
  /**
   * 📋 Récupère tous les membres de l'équipe SuperAdmin.
   * 
   * Endpoint: GET /api/superadmin/team
   */
  async getAll(): Promise<TeamListResponse> {
    const response: AxiosResponse<TeamListResponse> = await apiClient.get('/team');
    return response.data;
  },

  /**
   * ➕ Crée un nouveau membre SuperAdmin.
   * 
   * Endpoint: POST /api/superadmin/team
   * Requiert: Niveau MASTER
   */
  async create(data: TeamMemberCreate): Promise<TeamCreateResponse> {
    const response: AxiosResponse<TeamCreateResponse> = await apiClient.post('/team', data);
    return response.data;
  },

  /**
   * ✏️ Met à jour un membre SuperAdmin.
   * 
   * Endpoint: PUT /api/superadmin/team/{id}
   */
  async update(id: number, data: TeamMemberUpdate): Promise<TeamMember> {
    const response: AxiosResponse<{ success: boolean; membre: TeamMember }> = await apiClient.put(`/team/${id}`, data);
    return response.data.membre;
  },

  /**
   * ❌ Désactive un membre SuperAdmin.
   * 
   * Endpoint: DELETE /api/superadmin/team/{id}
   * Requiert: Niveau MASTER
   */
  async delete(id: number): Promise<void> {
    await apiClient.delete(`/team/${id}`);
  },
};

// =============================================================================
// PROFILE SERVICE - Profil SuperAdmin Connecté
// =============================================================================

export interface SuperAdminProfile {
  id: number;
  utilisateur_id: number;
  email: string;
  prenom: string;
  nom: string;
  nom_complet: string;
  niveau: 'LEVEL_MASTER' | 'LEVEL_CTO' | 'LEVEL_BACKEND' | 'LEVEL_DEVOPS' | 'LEVEL_FRONTEND';
  est_actif: boolean;
  permissions: Record<string, boolean>;
}

export const ProfileService = {
  /**
   * 👤 Récupère le profil du SuperAdmin actuellement connecté.
   * 
   * Endpoint: GET /api/superadmin/me
   * 
   * @returns Profil avec niveau et permissions
   */
  async getMe(): Promise<SuperAdminProfile> {
    const response: AxiosResponse<SuperAdminProfile> = await apiClient.get('/me');
    return response.data;
  },

  /**
   * 🔒 Change le mot de passe du SuperAdmin connecté.
   * 
   * Endpoint: POST /api/superadmin/me/change-password
   * 
   * @param data - Mot de passe actuel + nouveau + confirmation
   * @returns Message de succès
   */
  async changePassword(data: ChangePasswordRequest): Promise<ChangePasswordResponse> {
    const response: AxiosResponse<ChangePasswordResponse> = await apiClient.post('/me/change-password', data);
    return response.data;
  },
};

// =============================================================================
// PROMOTION SERVICE - Essais Gratuits & Promotions
// =============================================================================

export const PromotionService = {
  /**
   * 🎁 Accorde un essai gratuit à une ou plusieurs écoles.
   * 
   * Endpoint: POST /api/superadmin/promotions/essai-gratuit
   * 
   * @param data - Écoles ciblées, durée, pack, raison
   * @returns Résultat agrégé par école
   */
  async grantFreeTrial(data: PromotionEssaiGratuitRequest): Promise<PromotionEssaiGratuitResponse> {
    const response: AxiosResponse<PromotionEssaiGratuitResponse> = await apiClient.post('/promotions/essai-gratuit', data);
    return response.data;
  },
};

// =============================================================================
// EXPORT PAR DÉFAUT
// =============================================================================

/**
 * Service SuperAdmin RDC complet.
 * 
 * Usage :
 * ```typescript
 * import SuperAdminRDC from '@/services/EcoleService';
 * 
 * // Lister les écoles
 * const ecoles = await SuperAdminRDC.Ecole.getAll({ province: 'Kinshasa' });
 * 
 * // Changer son mot de passe
 * await SuperAdminRDC.Profile.changePassword({ ... });
 * 
 * // Accorder un essai gratuit
 * await SuperAdminRDC.Promotion.grantFreeTrial({ ... });
 * ```
 */
export default {
  Ecole: EcoleService,
  Impersonation: ImpersonationService,
  Dashboard: DashboardService,
  Abonnement: AbonnementService,
  Paiement: PaiementService,
  AuditLog: AuditLogService,
  Broadcast: BroadcastService,
  Team: TeamService,
  Profile: ProfileService,
  Promotion: PromotionService,
};
