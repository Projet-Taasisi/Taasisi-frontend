/**
 * 🇨🇩 TYPES SUPERADMIN - TAASISI SAAS
 *
 * Types TypeScript pour le module SuperAdmin, adaptés au contexte RDC.
 * Ces types correspondent aux schémas Pydantic du backend.
 *
 * @author Taasisi Team
 * @version 1.0.0
 */

// =============================================================================
// ENUMS - Provinces RDC
// =============================================================================

/**
 * Les 26 provinces de la République Démocratique du Congo.
 * Utilisé pour les formulaires de création d'écoles.
 */
export type ProvinceRDC =
  | "Kinshasa"
  | "Kongo-Central"
  | "Kwango"
  | "Kwilu"
  | "Mai-Ndombe"
  | "Equateur"
  | "Sud-Ubangi"
  | "Nord-Ubangi"
  | "Mongala"
  | "Tshuapa"
  | "Tshopo"
  | "Bas-Uele"
  | "Haut-Uele"
  | "Ituri"
  | "Nord-Kivu"
  | "Sud-Kivu"
  | "Maniema"
  | "Sankuru"
  | "Kasai"
  | "Kasai-Central"
  | "Kasai-Oriental"
  | "Lomami"
  | "Lualaba"
  | "Haut-Lomami"
  | "Tanganyika"
  | "Haut-Katanga";

/**
 * Liste des provinces pour les dropdowns.
 */
export const PROVINCES_RDC: ProvinceRDC[] = [
  "Kinshasa",
  "Kongo-Central",
  "Kwango",
  "Kwilu",
  "Mai-Ndombe",
  "Equateur",
  "Sud-Ubangi",
  "Nord-Ubangi",
  "Mongala",
  "Tshuapa",
  "Tshopo",
  "Bas-Uele",
  "Haut-Uele",
  "Ituri",
  "Nord-Kivu",
  "Sud-Kivu",
  "Maniema",
  "Sankuru",
  "Kasai",
  "Kasai-Central",
  "Kasai-Oriental",
  "Lomami",
  "Lualaba",
  "Haut-Lomami",
  "Tanganyika",
  "Haut-Katanga",
];

// =============================================================================
// ENUMS - Statuts et Packs
// =============================================================================

/**
 * Statuts possibles d'une école.
 */
export type StatutEcole = "actif" | "suspendu" | "en_attente" | "archive";

/**
 * Packs d'abonnement disponibles.
 */
export type PackAbonnement = "starter" | "pro" | "enterprise";

/**
 * Configuration des packs avec prix et fonctionnalités.
 */
export const PACKS_CONFIG: Record<
  PackAbonnement,
  {
    nom: string;
    prix_mensuel_usd: number;
    max_eleves: number;
    description: string;
    couleur: string;
  }
> = {
  starter: {
    nom: "Starter",
    prix_mensuel_usd: 29,
    max_eleves: 100,
    description: "Idéal pour les petites écoles",
    couleur: "bg-blue-500",
  },
  pro: {
    nom: "Pro",
    prix_mensuel_usd: 79,
    max_eleves: 500,
    description: "Pour les écoles en croissance",
    couleur: "bg-purple-500",
  },
  enterprise: {
    nom: "Enterprise",
    prix_mensuel_usd: 199,
    max_eleves: -1, // Illimité
    description: "Pour les grands établissements",
    couleur: "bg-gradient-to-r from-amber-500 to-orange-500",
  },
};

/**
 * Types d'écoles au Congo.
 */
export type TypeEcole =
  | "maternelle"
  | "primaire"
  | "secondaire"
  | "technique"
  | "universitaire";

/**
 * Niveaux SuperAdmin pour l'équipe Taasisi.
 */
export type SuperAdminLevel =
  | "LEVEL_MASTER"
  | "LEVEL_CTO"
  | "LEVEL_BACKEND"
  | "LEVEL_DEVOPS"
  | "LEVEL_FRONTEND";

// =============================================================================
// INTERFACES - École
// =============================================================================

/**
 * Représente une école (tenant) dans le système.
 */
export interface Ecole {
  id: number;
  uuid: string;
  nom: string;
  province: ProvinceRDC;
  ville: string;
  commune?: string;
  adresse?: string;
  type_ecole: TypeEcole;
  statut: StatutEcole;

  // Abonnement
  pack: PackAbonnement;
  date_expiration_abonnement: string;

  // Admin
  admin_id: number;
  admin_email: string;
  admin_telephone: string;
  admin_nom?: string;

  // Statistiques dénormalisées
  nombre_eleves: number;
  nombre_enseignants: number;
  nombre_classes: number;

  // Dates
  date_creation: string;
  date_modification?: string;
  derniere_connexion?: string;

  // Suspension
  date_suspension?: string;
  raison_suspension?: string;
  logo_url?: string;
}

/**
 * Données pour créer une nouvelle école.
 */
export interface EcoleCreateInput {
  nom: string;
  province: ProvinceRDC;
  ville: string;
  commune?: string;
  adresse?: string;
  type_ecole: TypeEcole;
  options?: string[];

  // Admin à créer avec l'école
  admin: {
    email: string;
    prenom: string;
    nom: string;
    telephone: string; // Format +243XXXXXXXXX
  };

  // Abonnement initial
  pack: PackAbonnement;
  date_debut_abonnement: string; // ISO format YYYY-MM-DD
  duree_mois?: number; // Durée en mois (1-36), défaut: 12
}

/**
 * Réponse après création d'une école.
 */
export interface EcoleCreateResponse {
  success: boolean;
  ecole: {
    id: number;
    uuid: string;
    nom: string;
    statut: string;
  };
  admin_compte: {
    id: number;
    email: string;
    mot_de_passe_temporaire: string;
    lien_activation: string;
  };
  notifications_envoyees: {
    sms: boolean;
    email: boolean;
    whatsapp: boolean;
  };
}

/**
 * Réponse paginée pour la liste des écoles.
 */
export interface EcoleListResponse {
  total: number;
  page: number;
  limit: number;
  ecoles: Ecole[];
}

/**
 * Détails complets d'une école avec abonnement et paiements.
 */
export interface EcoleDetailResponse extends Ecole {
  abonnement: Abonnement;
  paiements: Paiement[];
  statistiques: {
    utilisateurs_actifs_24h: number;
    connexions_mois: number;
    espace_stockage_mb: number;
  };
}

// =============================================================================
// INTERFACES - Abonnement & Paiement
// =============================================================================

/**
 * Statuts d'un abonnement.
 */
export type StatutAbonnement = "actif" | "expire" | "essai" | "annule" | "limite";

/**
 * Abonnement d'une école.
 */
export interface Abonnement {
  id: number;
  ecole_id: number;
  pack: PackAbonnement;
  date_debut: string;
  date_fin: string;
  statut: StatutAbonnement;
  montant_mensuel: number;
  devise: "USD" | "CDF";
  auto_renouvellement: boolean;
  // Compatibilité UI/Backend
  ecole_nom?: string;
  ecole_province?: string;
}

/**
 * Modes de paiement disponibles en RDC.
 */
export type ModePaiement =
  | "mobile_money_orange"
  | "mobile_money_airtel"
  | "mobile_money_mpesa"
  | "virement_bancaire"
  | "especes"
  | "orange_money"
  | "airtel_money"
  | "mpesa"
  | "carte_bancaire"
  | "virement";

/**
 * Statuts d'un paiement.
 */
export type StatutPaiement = "en_attente" | "confirme" | "echoue" | "rembourse";

/**
 * Paiement d'une école.
 */
export interface Paiement {
  id: number;
  ecole_id: number;
  abonnement_id: number;
  montant: number;
  devise: "USD" | "CDF";
  mode_paiement: ModePaiement;
  reference_transaction: string;
  statut: StatutPaiement;
  date_paiement: string;
  date_confirmation?: string;
  confirme_par?: string; // ID du SuperAdmin qui a confirmé
  notes?: string;
  // Compatibilité UI
  methode?: ModePaiement;
  reference?: string;
  ecole_nom?: string;
  ecole?: {
    id: number;
    nom: string;
    province: string;
  };
}

// =============================================================================
// INTERFACES - Impersonnalisation (Log-in As)
// =============================================================================

/**
 * Requête pour générer un token d'impersonnalisation.
 */
export interface ImpersonateRequest {
  ecole_id: string;
  raison: string;
  duree_minutes?: number; // Défaut: 30
}

/**
 * Réponse avec le token d'impersonnalisation.
 */
export interface ImpersonateResponse {
  token_impersonnalisation: string;
  expires_at: string;
  ecole_info: {
    nom: string;
    admin_email: string;
    province: ProvinceRDC;
  };
}

/**
 * État de l'impersonnalisation stocké en session.
 */
export interface ImpersonationState {
  isImpersonating: boolean;
  originalToken?: string;
  impersonationToken?: string;
  ecoleNom?: string;
  expiresAt?: string;
  raison?: string;
}

// =============================================================================
// INTERFACES - Audit Logs
// =============================================================================

/**
 * Actions tracées dans les Audit Logs.
 */
export type ActionAudit =
  | "creation_ecole"
  | "modification_ecole"
  | "suspension_ecole"
  | "reactivation_ecole"
  | "suppression_ecole"
  | "impersonation"
  | "impersonation_start"
  | "impersonation_end"
  | "modification_abonnement"
  | "enregistrement_paiement"
  | "reset_password"
  | "broadcast_envoi"
  | "broadcast_sent"
  | "login"
  | "logout"
  | "password_reset"
  | "configuration_modifiee"
  | "promotion_essai_gratuit"
  | "team_member_updated"
  | "password_changed";

/**
 * Niveaux de criticité des actions.
 */
export type CriticiteAudit = "info" | "warning" | "critical";
export type NiveauCriticite = CriticiteAudit;

/**
 * Entrée dans les logs d'audit.
 */
export interface AuditLogEntry {
  id: number;
  timestamp: string;
  acteur_id: number;
  acteur_email: string;
  acteur_niveau: SuperAdminLevel;
  action: ActionAudit;
  cible_type: "ecole" | "utilisateur" | "abonnement" | "systeme";
  cible_id?: number | string;
  cible_nom?: string;
  details: string | Record<string, unknown>;
  ip_address: string;
  user_agent?: string;
  criticite: CriticiteAudit;
  // Compatibilité avec d'anciens mocks/implémentations
  superadmin_email?: string;
  ecole_nom?: string;
  date_action?: string;
}

/**
 * Réponse paginée pour les Audit Logs.
 */
export interface AuditLogListResponse {
  total: number;
  page: number;
  limit: number;
  logs: AuditLogEntry[];
}

// =============================================================================
// INTERFACES - Broadcast
// =============================================================================

/**
 * Canaux de diffusion disponibles.
 */
export type CanalBroadcast = "email" | "sms" | "app" | "in_app";
export type StatutBroadcast = "brouillon" | "programme" | "en_cours" | "termine" | "annule" | "envoye";
export type TypeBroadcast = "info" | "urgent" | "maintenance" | "promo";
export type BroadcastType = TypeBroadcast;

/**
 * Données pour créer un broadcast.
 */
export interface BroadcastCreate {
  titre: string;
  message: string;
  canaux: CanalBroadcast[];
  type: TypeBroadcast;
  cible: {
    toutes_ecoles: boolean;
    provinces?: ProvinceRDC[];
    packs?: PackAbonnement[];
  };
  envoyer_immediatement?: boolean;
  date_programmee?: string;
}

/**
 * Broadcast enregistré.
 */
export interface Broadcast {
  id: number;
  titre: string;
  message: string;
  type: TypeBroadcast;
  canaux: CanalBroadcast[];
  cible: {
    toutes_ecoles: boolean;
    provinces?: ProvinceRDC[];
    packs?: PackAbonnement[];
  };
  nombre_destinataires?: number;
  nombre_envoyes?: number;
  nombre_echoues?: number;
  statut: StatutBroadcast;
  date_creation?: string;
  date_envoi?: string;
  superadmin_id?: number;
  cree_par?: string;
}

/**
 * Réponse pour une liste de broadcasts (pagination).
 */
export interface BroadcastListResponse {
  total: number;
  broadcasts: Broadcast[];
}

/**
 * Réponse après la création d'un broadcast.
 */
export interface BroadcastResponse {
  success: boolean;
  broadcast_id: string | number;
  destinataires: Record<string, number>;
  statut_envoi: Record<string, string>;
}

// =============================================================================
// INTERFACES - Dashboard SuperAdmin
// =============================================================================

/**
 * KPIs globaux du dashboard SuperAdmin.
 */
export interface DashboardSuperAdmin {
  total_ecoles: number;
  ecoles_actives: number;
  ecoles_suspendues: number;
  ecoles_en_attente: number;
  total_eleves: number;
  total_enseignants: number;
  revenu_mensuel_devise: "USD" | "CDF";
  revenu_mensuel_usd?: number;
  abonnements_expirant_7j: number;
  abonnements_expirant_30j: number;
  abonnements_expirant_bientot?: number;
  paiements_en_attente?: number;
  taux_croissance_mensuel: number;
  impaye_total: number;

  // Répartition géographique
  ecoles_par_province: Record<string, number>;

  // Répartition par pack
  ecoles_par_pack: Record<PackAbonnement, number>;

  // Tendances
  croissance_mensuelle_pourcent: number;

  // Alertes
  alertes: DashboardAlerte[];
}

/**
 * Alerte affichée dans le dashboard.
 */
export interface DashboardAlerte {
  id: string;
  type: "warning" | "danger" | "info";
  titre: string;
  message: string;
  lien?: string;
  date: string;
}

// =============================================================================
// INTERFACES - Requêtes API
// =============================================================================

/**
 * Paramètres de filtrage pour la liste des écoles.
 */
export interface EcoleFilters {
  page?: number;
  limit?: number;
  province?: ProvinceRDC;
  statut?: StatutEcole;
  pack?: PackAbonnement;
  recherche?: string;
  tri?: "date_creation" | "nom" | "derniere_connexion";
  ordre?: "asc" | "desc";
}

/**
 * Paramètres de filtrage pour les Audit Logs.
 */
export interface AuditLogFilters {
  page?: number;
  limit?: number;
  action?: ActionAudit;
  acteur_id?: number;
  cible_id?: number;
  criticite?: CriticiteAudit;
  date_debut?: string;
  date_fin?: string;
}

// =============================================================================
// INTERFACES - Changement de Mot de Passe
// =============================================================================

/**
 * Requête pour changer le mot de passe du SuperAdmin.
 */
export interface ChangePasswordRequest {
  mot_de_passe_actuel: string;
  nouveau_mot_de_passe: string;
  confirmation_mot_de_passe: string;
}

/**
 * Réponse après changement de mot de passe.
 */
export interface ChangePasswordResponse {
  message: string;
  success: boolean;
}

// =============================================================================
// INTERFACES - Promotions & Essai Gratuit
// =============================================================================

/**
 * Requête pour accorder un essai gratuit à une ou plusieurs écoles.
 */
export interface PromotionEssaiGratuitRequest {
  ecole_ids: number[];
  duree_jours?: number;         // Défaut: 30
  pack?: PackAbonnement;        // Défaut: "pro"
  raison: string;
  notifier_ecoles?: boolean;    // Défaut: true
}

/**
 * Résultat par école après l'octroi d'un essai gratuit.
 */
export interface PromotionEcoleResultat {
  ecole_id: number;
  ecole_nom: string;
  succes: boolean;
  message: string;
  date_fin_essai?: string;
  erreur?: string;
}

/**
 * Réponse agrégée de l'octroi d'essais gratuits.
 */
export interface PromotionEssaiGratuitResponse {
  success: boolean;
  message: string;
  total_ecoles: number;
  ecoles_traitees: number;
  ecoles_en_erreur: number;
  resultats: PromotionEcoleResultat[];
}

// =============================================================================
// HELPERS
// =============================================================================

/**
 * Valide un numéro de téléphone congolais.
 * Format attendu: +243XXXXXXXXX (9 chiffres après +243)
 */
export const validatePhoneRDC = (phone: string): boolean => {
  const regex = /^\+243[0-9]{9}$/;
  return regex.test(phone);
};

/**
 * Formate un numéro pour l'affichage.
 * +243812345678 -> +243 81 234 56 78
 */
export const formatPhoneRDC = (phone: string): string => {
  if (!phone || phone.length !== 13) return phone;
  return `${phone.slice(0, 4)} ${phone.slice(4, 6)} ${phone.slice(6, 9)} ${phone.slice(9, 11)} ${phone.slice(11)}`;
};

/**
 * Retourne la couleur du badge selon le statut.
 */
export const getStatutColor = (statut: StatutEcole): string => {
  const colors: Record<StatutEcole, string> = {
    actif: "bg-green-100 text-green-800",
    suspendu: "bg-red-100 text-red-800",
    en_attente: "bg-yellow-100 text-yellow-800",
    archive: "bg-gray-100 text-gray-800",
  };
  return colors[statut] || "bg-gray-100 text-gray-800";
};

/**
 * Retourne le label français du statut.
 */
export const getStatutLabel = (statut: StatutEcole): string => {
  const labels: Record<StatutEcole, string> = {
    actif: "Actif",
    suspendu: "Suspendu",
    en_attente: "En attente",
    archive: "Archivé",
  };
  return labels[statut] || statut;
};

/**
 * Retourne le label français du pack.
 */
export const getPackLabel = (pack: PackAbonnement): string => {
  return PACKS_CONFIG[pack]?.nom || pack;
};
