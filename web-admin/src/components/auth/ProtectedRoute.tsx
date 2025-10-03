import React from 'react';
import type { UserRoleType } from '../../types/auth';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: UserRoleType;
  requiredRoles?: UserRoleType[];
  requiredPermission?: string;
  requiredSchoolAccess?: number;
  fallbackPath?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
}) => {
  // TEMPORAIRE: Désactiver l'authentification pour le développement
  console.log('🚀 ProtectedRoute: Authentification désactivée pour le développement');
  
  // Retourner directement le contenu sans vérifications
  return <>{children}</>;
};

// Composant pour les routes SUPERADMIN uniquement
export const SuperAdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <ProtectedRoute requiredRole={12}>
      {children}
    </ProtectedRoute>
  );
};

// Composant pour les routes ADMIN+ (ADMIN_ECOLE et plus)
export const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ProtectedRoute requiredRole={11}>
    {children}
  </ProtectedRoute>
);

// Composant pour les routes DIRECTEUR+ (DIRECTEUR et plus)
export const DirecteurRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ProtectedRoute requiredRole={10}>
    {children}
  </ProtectedRoute>
);

// Composant pour les routes ENSEIGNANT+ (ENSEIGNANT et plus)
export const EnseignantRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ProtectedRoute requiredRole={3}>
    {children}
  </ProtectedRoute>
);

export default ProtectedRoute;
