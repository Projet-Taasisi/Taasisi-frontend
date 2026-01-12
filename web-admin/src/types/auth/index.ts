export interface User {
  id: string;
  uuid: string;
  lastName: string;
  firstName: string;
  nom_complet: string;
  email?: string;
  numero_telephone?: string;
  roles: Role[];
  ecoles: UserSchool[];
  statut: UserStatus;
  est_actif: boolean;
  tenant_id: string;
  derniere_connexion_le?: string;
}

export interface Role {
  id: number;
  nom: RoleType;
  description?: string;
}

export type RoleType = 
  | 'SUPER_ADMINISTRATEUR'
  | 'ADMINISTRATEUR' 
  | 'PREFET'
  | 'DIRECTEUR_ETUDES'
  | 'DIRECTEUR_DISCIPLINE'
  | 'SECRETAIRE'
  | 'COMPTABLE'
  | 'ENSEIGNANT'
  | 'PARENT'
  | 'ELEVE';

export type UserStatus = 
  | 'EN_ATTENTE'
  | 'ACTIF'
  | 'INACTIF'
  | 'SUSPENDU'
  | 'SUPPRIME';

export interface UserSchool {
  ecole_id: number;
  role_id: number;
  cree_le: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  phoneNumber: string;
}

export interface VerifyOTPCredentials {
  phoneNumber: string;
  code: string;
  confirmationResult?: unknown;
}

export interface AuthResponse {
  success: boolean;
  user?: User;
  token?: string;
  message?: string;
  error?: string;
}
