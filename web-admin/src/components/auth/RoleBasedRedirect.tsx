import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { LoadingSpinner } from '../ui/LoadingSpinner';

const RoleBasedRedirect: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!loading && isAuthenticated && user) {
      // Si l'utilisateur est un SuperAdmin et qu'il accède à /dashboard
      if (user.role === 12 && location.pathname === '/dashboard') {
        console.log('🔄 Redirection SuperAdmin vers interface dédiée');
        navigate('/superadmin/dashboard/global', { replace: true });
      }
    }
  }, [user, loading, isAuthenticated, location.pathname, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return <>{children}</>;
};

export default RoleBasedRedirect;
