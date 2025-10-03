// Types pour les permissions ADMIN_ECOLE
export type AdminEcolePermission = 
  | 'school:read'
  | 'school:write'
  | 'students:read'
  | 'students:write'
  | 'students:delete'
  | 'teachers:read'
  | 'teachers:write'
  | 'teachers:delete'
  | 'classes:read'
  | 'classes:write'
  | 'classes:delete'
  | 'courses:read'
  | 'courses:write'
  | 'evaluations:read'
  | 'evaluations:write'
  | 'evaluations:validate'
  | 'attendance:read'
  | 'attendance:write'
  | 'finance:read'
  | 'finance:write'
  | 'finance:validate'
  | 'communications:read'
  | 'communications:write'
  | 'communications:send'
  | 'reports:read'
  | 'reports:generate'
  | 'settings:read'
  | 'settings:write'
  | 'users:read'
  | 'users:write';

// Groupes de permissions par fonctionnalité
export const PERMISSION_GROUPS = {
  SCHOOL_MANAGEMENT: [
    'school:read',
    'school:write',
    'settings:read',
    'settings:write'
  ] as AdminEcolePermission[],
  
  STUDENT_MANAGEMENT: [
    'students:read',
    'students:write',
    'students:delete'
  ] as AdminEcolePermission[],
  
  TEACHER_MANAGEMENT: [
    'teachers:read',
    'teachers:write',
    'teachers:delete'
  ] as AdminEcolePermission[],
  
  CLASS_MANAGEMENT: [
    'classes:read',
    'classes:write',
    'classes:delete',
    'courses:read',
    'courses:write'
  ] as AdminEcolePermission[],
  
  ACADEMIC_MANAGEMENT: [
    'evaluations:read',
    'evaluations:write',
    'evaluations:validate',
    'attendance:read',
    'attendance:write'
  ] as AdminEcolePermission[],
  
  FINANCIAL_MANAGEMENT: [
    'finance:read',
    'finance:write',
    'finance:validate'
  ] as AdminEcolePermission[],
  
  COMMUNICATION_MANAGEMENT: [
    'communications:read',
    'communications:write',
    'communications:send'
  ] as AdminEcolePermission[],
  
  REPORTING: [
    'reports:read',
    'reports:generate'
  ] as AdminEcolePermission[],
  
  USER_MANAGEMENT: [
    'users:read',
    'users:write'
  ] as AdminEcolePermission[]
};

// Permissions par défaut pour ADMIN_ECOLE
export const DEFAULT_ADMIN_ECOLE_PERMISSIONS: AdminEcolePermission[] = [
  // Gestion école
  'school:read',
  'school:write',
  
  // Gestion élèves
  'students:read',
  'students:write',
  'students:delete',
  
  // Gestion enseignants
  'teachers:read',
  'teachers:write',
  
  // Gestion classes
  'classes:read',
  'classes:write',
  'courses:read',
  'courses:write',
  
  // Gestion académique
  'evaluations:read',
  'evaluations:write',
  'evaluations:validate',
  'attendance:read',
  'attendance:write',
  
  // Gestion financière
  'finance:read',
  'finance:write',
  'finance:validate',
  
  // Communications
  'communications:read',
  'communications:write',
  'communications:send',
  
  // Rapports
  'reports:read',
  'reports:generate',
  
  // Paramètres
  'settings:read',
  'settings:write',
  
  // Utilisateurs école
  'users:read',
  'users:write'
];

// Vérificateur de permissions
export class AdminEcolePermissionChecker {
  private permissions: AdminEcolePermission[];

  constructor(permissions: AdminEcolePermission[]) {
    this.permissions = permissions;
  }

  // Vérifier une permission simple
  hasPermission(permission: AdminEcolePermission): boolean {
    return this.permissions.includes(permission);
  }

  // Vérifier plusieurs permissions (ET logique)
  hasAllPermissions(permissions: AdminEcolePermission[]): boolean {
    return permissions.every(permission => this.hasPermission(permission));
  }

  // Vérifier au moins une permission (OU logique)
  hasAnyPermission(permissions: AdminEcolePermission[]): boolean {
    return permissions.some(permission => this.hasPermission(permission));
  }

  // Vérifier l'accès à un groupe de fonctionnalités
  canAccessFeatureGroup(group: keyof typeof PERMISSION_GROUPS): boolean {
    const groupPermissions = PERMISSION_GROUPS[group];
    return this.hasAnyPermission(groupPermissions);
  }

  // Vérifier les permissions de lecture pour une ressource
  canRead(resource: 'students' | 'teachers' | 'classes' | 'evaluations' | 'finance' | 'communications' | 'reports' | 'settings' | 'users'): boolean {
    return this.hasPermission(`${resource}:read` as AdminEcolePermission);
  }

  // Vérifier les permissions d'écriture pour une ressource
  canWrite(resource: 'students' | 'teachers' | 'classes' | 'evaluations' | 'finance' | 'communications' | 'settings' | 'users'): boolean {
    return this.hasPermission(`${resource}:write` as AdminEcolePermission);
  }

  // Vérifier les permissions de suppression pour une ressource
  canDelete(resource: 'students' | 'teachers' | 'classes'): boolean {
    return this.hasPermission(`${resource}:delete` as AdminEcolePermission);
  }

  // Obtenir toutes les permissions
  getAllPermissions(): AdminEcolePermission[] {
    return [...this.permissions];
  }

  // Vérifier si l'utilisateur peut gérer les utilisateurs de l'école
  canManageSchoolUsers(): boolean {
    return this.hasAllPermissions(['users:read', 'users:write']);
  }

  // Vérifier si l'utilisateur peut valider les évaluations
  canValidateEvaluations(): boolean {
    return this.hasPermission('evaluations:validate');
  }

  // Vérifier si l'utilisateur peut envoyer des communications
  canSendCommunications(): boolean {
    return this.hasPermission('communications:send');
  }

  // Vérifier si l'utilisateur peut générer des rapports
  canGenerateReports(): boolean {
    return this.hasPermission('reports:generate');
  }

  // Vérifier si l'utilisateur peut valider les transactions financières
  canValidateFinancialTransactions(): boolean {
    return this.hasPermission('finance:validate');
  }
}

// Utilitaires pour les permissions
export const AdminEcolePermissionUtils = {
  // Créer un checker de permissions
  createChecker: (permissions: AdminEcolePermission[]) => {
    return new AdminEcolePermissionChecker(permissions);
  },

  // Obtenir les permissions par défaut
  getDefaultPermissions: (): AdminEcolePermission[] => {
    return [...DEFAULT_ADMIN_ECOLE_PERMISSIONS];
  },

  // Vérifier si une permission existe
  isValidPermission: (permission: string): permission is AdminEcolePermission => {
    return DEFAULT_ADMIN_ECOLE_PERMISSIONS.includes(permission as AdminEcolePermission);
  },

  // Obtenir les permissions d'un groupe
  getGroupPermissions: (group: keyof typeof PERMISSION_GROUPS): AdminEcolePermission[] => {
    return [...PERMISSION_GROUPS[group]];
  },

  // Formater une permission pour l'affichage
  formatPermissionLabel: (permission: AdminEcolePermission): string => {
    const [resource, action] = permission.split(':');
    const resourceLabels: Record<string, string> = {
      school: 'École',
      students: 'Élèves',
      teachers: 'Enseignants',
      classes: 'Classes',
      courses: 'Cours',
      evaluations: 'Évaluations',
      attendance: 'Présences',
      finance: 'Finance',
      communications: 'Communications',
      reports: 'Rapports',
      settings: 'Paramètres',
      users: 'Utilisateurs'
    };

    const actionLabels: Record<string, string> = {
      read: 'Lecture',
      write: 'Écriture',
      delete: 'Suppression',
      validate: 'Validation',
      send: 'Envoi',
      generate: 'Génération'
    };

    return `${resourceLabels[resource] || resource} - ${actionLabels[action] || action}`;
  }
};

export default AdminEcolePermissionUtils;
