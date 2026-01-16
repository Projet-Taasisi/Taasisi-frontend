import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { LoadingSpinner } from '../ui/LoadingSpinner';

interface SuperAdminRedirectWrapperProps {
  children: React.ReactNode;
}

const SuperAdminRedirectWrapper: React.FC<SuperAdminRedirectWrapperProps> = ({ children }) => {
  const { user, loading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!loading && user) {
      console.log('🔒 SuperAdminRedirectWrapper - Vérification utilisateur:', {
        role: user.role,
        isSuperAdmin: user.role === 12,
        currentPath: window.location.pathname
      });
    }
  }, [user, loading]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" text="Vérification des permissions..." />
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  // Si l'utilisateur est SuperAdmin, le rediriger vers son interface
  if (user.role === 12) {
    console.log('🚀 Redirection SuperAdmin détectée');
    return <Navigate to="/superadmin/dashboard/global" replace />;
  }

  // Pour les autres utilisateurs, afficher le contenu normal
  return <>{children}</>;
};

export default SuperAdminRedirectWrapper;
