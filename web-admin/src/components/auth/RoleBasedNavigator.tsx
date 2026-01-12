/**
 * 🎯 NAVIGATEUR AUTOMATIQUE PAR RÔLE
 * 
 * Ce composant redirige automatiquement les utilisateurs vers leur interface
 * appropriée selon leur rôle après authentification.
 * 
 * En MODE DEMO (VITE_DEMO_MODE=true), l'authentification est bypassée.
 */

import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { getDashboardForRole, canAccessPath } from '../../utils/roleRedirection';
import { LoadingSpinner } from '../ui/LoadingSpinner';

// ============================================
// MODE DEMO - Accès direct sans authentification
// ============================================
const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === 'true';

interface RoleBasedNavigatorProps {
  children: React.ReactNode;
}

export const RoleBasedNavigator: React.FC<RoleBasedNavigatorProps> = ({ children }) => {
  const { user, loading, isAuthenticated } = useAuth();
  const location = useLocation();

  // Ne pas intercepter la page de login
  if (location.pathname === '/login') {
    return <>{children}</>;
  }

  // ============================================
  // MODE DEMO - Bypass complet de l'authentification
  // ============================================
  if (DEMO_MODE) {
    console.log('🎮 MODE DEMO ACTIVÉ - Navigation libre autorisée pour:', location.pathname);
    
    // Si sur la page racine, rediriger vers SuperAdmin par défaut
    if (location.pathname === '/' || location.pathname === '') {
      return <Navigate to="/superadmin/dashboard/global" replace />;
    }
    
    return <>{children}</>;
  }

  // Afficher le loading pendant la vérification
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="lg" text="Vérification de vos accès..." />
      </div>
    );
  }

  // Si pas authentifié, rediriger vers login
  if (!isAuthenticated || !user) {
    console.log('🚫 Utilisateur non authentifié, redirection vers /login');
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Si sur la page racine (/), rediriger vers le dashboard du rôle
  if (location.pathname === '/' || location.pathname === '') {
    const dashboard = getDashboardForRole(user.role);
    console.log(`🎯 Redirection automatique vers dashboard de ${user.role}:`, dashboard);
    return <Navigate to={dashboard} replace />;
  }

  // SuperAdmin (niveau 12) peut accéder à tout
  if (user.role !== 12) {
    // Pour les autres rôles, vérifier l'accès
    if (!canAccessPath(user.role, location.pathname)) {
      console.warn(`⚠️ Accès refusé: ${user.role} essaie d'accéder à ${location.pathname}`);
      const dashboard = getDashboardForRole(user.role);
      return (
        <Navigate 
          to={dashboard} 
          replace 
          state={{ 
            message: 'Accès non autorisé. Vous avez été redirigé vers votre dashboard.' 
          }} 
        />
      );
    }
  }

  // Utilisateur autorisé, afficher le contenu
  return <>{children}</>;
};

export default RoleBasedNavigator;

