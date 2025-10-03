import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAdminEcoleAuth } from '../../hooks/admin-ecole/useAdminEcoleAuth';
import LoadingSpinner from '../ui/LoadingSpinner';

interface AdminEcoleProtectedRouteProps {
  children: React.ReactNode;
  requiredPermission?: string;
  fallbackPath?: string;
}

const AdminEcoleProtectedRoute: React.FC<AdminEcoleProtectedRouteProps> = ({
  children,
  requiredPermission,
  fallbackPath = '/unauthorized'
}) => {
  const { 
    user, 
    loading, 
    isAuthenticated, 
    isAdminEcole, 
    hasPermission 
  } = useAdminEcoleAuth();
  const location = useLocation();

  // Afficher le spinner pendant le chargement
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <LoadingSpinner />
          <p className="mt-4 text-gray-600">Vérification des permissions...</p>
        </div>
      </div>
    );
  }

  // Pas de redirection automatique - laisser passer tous les utilisateurs authentifiés
  // Le système d'auth créera automatiquement un utilisateur ADMIN_ECOLE si nécessaire

  // Vérifier la permission spécifique si requise
  if (requiredPermission && !hasPermission(requiredPermission)) {
    console.warn(`⚠️ Permission refusée - ${requiredPermission} requise`);
    return (
      <Navigate 
        to={fallbackPath} 
        state={{ 
          message: `Permission requise: ${requiredPermission}`,
          from: location.pathname 
        }} 
        replace 
      />
    );
  }

  // Autoriser l'accès
  return <>{children}</>;
};

export default AdminEcoleProtectedRoute;
