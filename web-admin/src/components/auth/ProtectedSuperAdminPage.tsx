/**
 * 🛡️ COMPOSANT - ProtectedSuperAdminPage
 * 
 * Protège une page SuperAdmin en vérifiant les permissions de l'utilisateur.
 * Si l'utilisateur n'a pas la permission requise, affiche un message d'accès refusé.
 * 
 * @author Taasisi Team
 * @version 1.0.0
 */

import React from 'react';
import { Navigate } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { useSuperAdminPermissions } from '../../hooks/useSuperAdminPermissions';
import { SuperAdminButton } from '../ui/superadmin';

interface ProtectedSuperAdminPageProps {
  /** Clé de permission requise pour accéder à cette page */
  requiredPermission: string;
  /** Contenu de la page à afficher si autorisé */
  children: React.ReactNode;
  /** Titre de la page (pour le message d'erreur) */
  pageTitle?: string;
  /** Rediriger vers une autre page au lieu d'afficher un message */
  redirectTo?: string;
}

/**
 * Wrapper pour protéger les pages SuperAdmin par permission.
 * 
 * @example
 * ```tsx
 * // Dans une page
 * <ProtectedSuperAdminPage requiredPermission="team_management" pageTitle="Gestion de l'équipe">
 *   <TeamManagement />
 * </ProtectedSuperAdminPage>
 * 
 * // Ou dans les routes
 * <Route path="/team" element={
 *   <ProtectedSuperAdminPage requiredPermission="team_management">
 *     <TeamManagement />
 *   </ProtectedSuperAdminPage>
 * } />
 * ```
 */
export const ProtectedSuperAdminPage: React.FC<ProtectedSuperAdminPageProps> = ({
  requiredPermission,
  children,
  pageTitle = 'cette page',
  redirectTo,
}) => {
  const { hasPermission, loading, niveauLabel } = useSuperAdminPermissions();

  // Pendant le chargement des permissions
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Vérifier la permission
  const isAllowed = hasPermission(requiredPermission);

  // Si non autorisé et redirection configurée
  if (!isAllowed && redirectTo) {
    return <Navigate to={redirectTo} replace />;
  }

  // Si non autorisé, afficher le message d'accès refusé
  if (!isAllowed) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-8">
        <div className="bg-red-50 dark:bg-red-900/20 rounded-full p-6 mb-6">
          <ShieldAlert className="w-16 h-16 text-red-500" />
        </div>
        
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Accès Refusé
        </h1>
        
        <p className="text-gray-600 dark:text-gray-400 text-center max-w-md mb-2">
          Vous n'avez pas les permissions nécessaires pour accéder à {pageTitle}.
        </p>
        
        <p className="text-sm text-gray-500 dark:text-gray-500 mb-6">
          Votre niveau actuel : <span className="font-semibold text-primary">{niveauLabel || 'Inconnu'}</span>
        </p>
        
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 mb-6 max-w-md">
          <p className="text-sm text-amber-800 dark:text-amber-300">
            <strong>Permission requise :</strong> {requiredPermission.replace(/_/g, ' ')}
          </p>
          <p className="text-xs text-amber-600 dark:text-amber-400 mt-1">
            Contactez un administrateur MASTER ou CTO pour obtenir l'accès.
          </p>
        </div>
        
        <SuperAdminButton
          variant="outline"
          icon={ArrowLeft}
          onClick={() => window.history.back()}
        >
          Retour
        </SuperAdminButton>
      </div>
    );
  }

  // Si autorisé, afficher le contenu
  return <>{children}</>;
};

export default ProtectedSuperAdminPage;
