import React, { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { LoadingSpinner } from '../ui/LoadingSpinner';

const SmartRedirect: React.FC = () => {
  const { user, loading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!loading && user) {
      console.log('🎯 SmartRedirect - Utilisateur détecté:', {
        role: user.role,
        isSuperAdmin: user.role === 12
      });
    }
  }, [user, loading]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" text="Redirection intelligente..." />
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  // Redirection basée sur le rôle
  if (user.role === 12) {
    console.log('🚀 Redirection SuperAdmin vers interface dédiée');
    return <Navigate to="/superadmin/dashboard/global" replace />;
  }

  // Pour les autres rôles, rediriger vers le dashboard normal
  return <Navigate to="/dashboard" replace />;
};

export default SmartRedirect;
