// Types pour l'authentification et les rôles utilisateur
export const UserRole = {
  ELEVE: 1,
  PARENT: 2,
  ENSEIGNANT: 3,
  TITULAIRE: 4,
  PREFET: 5,
  DIRECTEUR_ETUDES: 6,
  DIRECTEUR_DISCIPLINE: 7,
  SECRETAIRE: 8,
  COMPTABLE: 9,
  DIRECTEUR: 10,
  ADMIN: 11,
  SUPERADMIN: 12
} as const;

export type UserRoleType = typeof UserRole[keyof typeof UserRole];

export interface User {
  id: number;
  email: string;
  role: UserRoleType;
  firstName: string;
  lastName: string;
  phone?: string;
  numero_telephone?: string;
  is_active: boolean;
  tenant_id?: string;
  created_at: string;
  updated_at: string;
  roles: Role[];
  ecoles: UserEcole[];
  permissions?: string[];
}

export interface Role {
  id: number;
  nom: string;
  description?: string;
  niveau_hierarchique: number;
  permissions: Permission[];
}

export interface Permission {
  id: number;
  nom: string;
  description?: string;
  resource: string;
  action: string;
}

export interface UserEcole {
  id: number;
  user_id: number;
  ecole_id: number;
  role_id: number;
  is_active: boolean;
  created_at: string;
}

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  roleLogin: (role: UserRoleType) => Promise<void>;
  logout: () => void;
  hasRole: (role: string | UserRoleType | (string | UserRoleType)[]) => boolean;
  hasSchoolAccess: (schoolId: number) => boolean;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  user: User;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: UserRoleType;
}

// Fonction utilitaire pour vérifier les permissions
export const hasPermission = (
  user: User | null,
  resource: string,
  action: string
): boolean => {
  if (!user) return false;
  
  // Super admin a tous les droits
  if (user.roles.some(r => r.nom === 'SUPERADMIN')) return true;
  
  // Vérifier les permissions spécifiques
  return user.roles.some(role =>
    role.permissions.some(permission =>
      permission.resource === resource && permission.action === action
    )
  );
};

// Fonction utilitaire pour vérifier les rôles
export const hasRole = (
  user: User | null, 
  role: string | UserRoleType | (string | UserRoleType)[]
): boolean => {
  if (!user) return false;

  const rolesToCheck = Array.isArray(role) ? role : [role];

  return rolesToCheck.some(r => {
    if (typeof r === 'number') {
      return user.role === r;
    }
    return user.roles.some(userRole => userRole.nom === r);
  });
};

// Fonction utilitaire pour obtenir le niveau hiérarchique le plus élevé
export const getHighestRoleLevel = (user: User | null): number => {
  if (!user || !user.roles.length) return 0;
  return Math.max(...user.roles.map(role => role.niveau_hierarchique));
};

// Fonction utilitaire pour vérifier l'accès à une école
export const hasSchoolAccess = (user: User | null, schoolId: number): boolean => {
  if (!user) return false;
  return user.ecoles.some(ecole => ecole.ecole_id === schoolId && ecole.is_active);
};
