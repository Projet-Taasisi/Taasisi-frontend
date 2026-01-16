import { useAuth } from '../../contexts/AuthContext';

export interface AdminEcoleUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'ADMIN_ECOLE';
  schoolId: string;
  schoolName: string;
  tenantId: string;
  permissions: string[];
}

export interface SchoolTenant {
  schoolId: string;
  schoolName: string;
  tenantId: string;
}

export const useAdminEcoleAuth = () => {
  const { user, loading, error, logout } = useAuth();

  // Vérifier si l'utilisateur est un ADMIN_ECOLE ou SUPERADMIN (qui a accès à tout)
  const isAdminEcole = user?.role === 11 || user?.role === 12 || user?.roles?.some(role => role.nom === 'ADMIN_ECOLE' || role.nom === 'SUPERADMIN');
  
  // Données spécifiques à l'école (mock data pour développement)
  const schoolTenant: SchoolTenant | null = isAdminEcole ? {
    schoolId: 'ecole-001',
    schoolName: 'Complexe Scolaire La Réussite',
    tenantId: 'tenant-ecole-001'
  } : null;

  // Utilisateur ADMIN_ECOLE avec données étendues
  const adminEcoleUser: AdminEcoleUser | null = isAdminEcole && user ? {
    id: String(user.id),
    email: user.email,
    firstName: user.firstName || '',
    lastName: user.lastName || '',
    role: 'ADMIN_ECOLE',
    schoolId: schoolTenant?.schoolId || '',
    schoolName: schoolTenant?.schoolName || '',
    tenantId: schoolTenant?.tenantId || '',
    permissions: [
      'school:read',
      'school:write',
      'students:read',
      'students:write',
      'students:delete',
      'teachers:read',
      'teachers:write',
      'teachers:delete',
      'classes:read',
      'classes:write',
      'classes:delete',
      'evaluations:read',
      'evaluations:write',
      'evaluations:delete',
      'finance:read',
      'finance:write',
      'communications:read',
      'communications:write',
      'reports:read',
      'settings:read',
      'settings:write'
    ]
  } : null;

  // Pas de redirection automatique - laissons le routing gérer cela

  // Vérifier une permission spécifique
  const hasPermission = (permission: string): boolean => {
    if (!adminEcoleUser) return false;
    return adminEcoleUser.permissions.includes(permission);
  };

  // Vérifier l'accès à une ressource de l'école
  const canAccessSchoolResource = (resourceSchoolId?: string): boolean => {
    if (!adminEcoleUser || !schoolTenant) return false;
    
    // Si pas de schoolId spécifié, on autorise (ressource générale)
    if (!resourceSchoolId) return true;
    
    // Vérifier que la ressource appartient à l'école de l'admin
    return resourceSchoolId === schoolTenant.schoolId;
  };

  // Obtenir les informations de l'école
  const getSchoolInfo = () => {
    return schoolTenant;
  };

  // Vérifier si l'utilisateur peut gérer les utilisateurs de l'école
  const canManageSchoolUsers = (): boolean => {
    return hasPermission('school:write');
  };

  // Vérifier si l'utilisateur peut voir les rapports financiers
  const canViewFinancialReports = (): boolean => {
    return hasPermission('finance:read');
  };

  return {
    // État de l'authentification
    user: adminEcoleUser,
    schoolTenant,
    loading,
    error,
    isAuthenticated: !!adminEcoleUser,
    isAdminEcole,
    logout,

    // Permissions - toujours retourner un tableau
    permissions: adminEcoleUser?.permissions || [],

    // Méthodes de vérification
    hasPermission,
    canAccessSchoolResource,
    canManageSchoolUsers,
    canViewFinancialReports,
    getSchoolInfo,

    // Informations utiles
    schoolId: schoolTenant?.schoolId,
    schoolName: schoolTenant?.schoolName,
    tenantId: schoolTenant?.tenantId
  };
};

export default useAdminEcoleAuth;
