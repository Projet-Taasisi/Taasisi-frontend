/**
 * 🔐 HOOK - useSuperAdminPermissions
 * 
 * Hook réutilisable pour accéder aux permissions du SuperAdmin connecté.
 * Utilise l'API /me pour récupérer le niveau et les permissions.
 * 
 * @author Taasisi Team
 * @version 1.0.0
 */

import { useState, useEffect, useCallback } from 'react';
import { ProfileService, type SuperAdminProfile } from '../services/EcoleService';

export type SuperAdminLevel = 
  | 'LEVEL_MASTER' 
  | 'LEVEL_CTO' 
  | 'LEVEL_BACKEND' 
  | 'LEVEL_DEVOPS' 
  | 'LEVEL_FRONTEND';

export interface SuperAdminPermissions {
  // Permissions de base (tous les niveaux)
  dashboard: boolean;
  dashboard_v2: boolean;
  ecoles_list: boolean;
  ecoles_details: boolean;
  ecoles_stats: boolean;
  rapports: boolean;
  audit_logs: boolean;
  profil: boolean;

  // Permissions intermédiaires
  admins_list: boolean;
  admins_create: boolean;
  admins_permissions: boolean;
  monitoring: boolean;
  abonnements: boolean;
  paiements: boolean;
  impersonnalisation: boolean;

  // Permissions avancées
  ecoles_create: boolean;
  ecoles_suspend: boolean;
  ecoles_delete: boolean;
  configuration: boolean;
  broadcast: boolean;
  team_management: boolean;
  team_create: boolean;
  team_delete: boolean;
  system_maintenance: boolean;
}

export interface UseSuperAdminPermissionsResult {
  /** Profil complet du SuperAdmin connecté */
  profile: SuperAdminProfile | null;
  
  /** Permissions du SuperAdmin */
  permissions: Record<string, boolean>;
  
  /** Niveau du SuperAdmin (ex: "LEVEL_FRONTEND") */
  niveau: SuperAdminLevel | null;
  
  /** Niveau formaté pour affichage (ex: "FRONTEND") */
  niveauLabel: string;
  
  /** Indique si le chargement est en cours */
  loading: boolean;
  
  /** Erreur éventuelle */
  error: string | null;
  
  /** Vérifie si l'utilisateur a une permission spécifique */
  hasPermission: (key: string) => boolean;
  
  /** Vérifie si l'utilisateur a au moins l'un des niveaux spécifiés */
  hasLevel: (...levels: SuperAdminLevel[]) => boolean;
  
  /** Recharge le profil */
  refresh: () => Promise<void>;
}

// Permissions de base par défaut (toujours accessibles pendant le chargement)
export const BASE_PERMISSIONS: Record<string, boolean> = {
  dashboard: true,
  dashboard_v2: true,
  ecoles_list: true,
  ecoles_details: true,
  ecoles_stats: true,
  rapports: true,
  audit_logs: true,
  profil: true,
};

/**
 * Hook pour accéder aux permissions du SuperAdmin connecté.
 * 
 * @example
 * ```tsx
 * const { hasPermission, niveauLabel, loading } = useSuperAdminPermissions();
 * 
 * if (loading) return <Spinner />;
 * 
 * return (
 *   <div>
 *     <p>Niveau: {niveauLabel}</p>
 *     {hasPermission('ecoles_create') && <Button>Créer École</Button>}
 *   </div>
 * );
 * ```
 */
export function useSuperAdminPermissions(): UseSuperAdminPermissionsResult {
  const [profile, setProfile] = useState<SuperAdminProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await ProfileService.getMe();
      setProfile(data);
    } catch (err: any) {
      console.error('Erreur chargement profil SuperAdmin:', err);
      // Ne pas bloquer si erreur, garder les permissions de base
      // Extraire un message string — detail peut être string, objet, ou tableau d'objets Pydantic
      const detail = err.response?.data?.detail;
      let errorMsg = 'Erreur de chargement';
      if (typeof detail === 'string') {
        errorMsg = detail;
      } else if (Array.isArray(detail)) {
        errorMsg = detail.map((d: any) => (typeof d === 'string' ? d : d.msg || JSON.stringify(d))).join('; ');
      } else if (detail && typeof detail === 'object') {
        errorMsg = detail.msg || JSON.stringify(detail);
      }
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const hasPermission = useCallback(
    (key: string): boolean => {
      // Priorité aux permissions chargées du profil
      if (profile?.permissions && key in profile.permissions) {
        return profile.permissions[key] === true;
      }
      // Sinon, repli sur les permissions de base
      return BASE_PERMISSIONS[key] === true;
    },
    [profile]
  );

  const hasLevel = useCallback(
    (...levels: SuperAdminLevel[]): boolean => {
      if (!profile?.niveau) return false;
      const currentLevel = profile.niveau as SuperAdminLevel;
      return levels.includes(currentLevel);
    },
    [profile]
  );

  const niveauLabel = profile?.niveau?.replace('LEVEL_', '') || (loading ? 'Chargement...' : 'SuperAdmin');

  return {
    profile,
    permissions: profile?.permissions || BASE_PERMISSIONS,
    niveau: (profile?.niveau as SuperAdminLevel) || null,
    niveauLabel,
    loading,
    error,
    hasPermission,
    hasLevel,
    refresh: fetchProfile,
  };
}

export default useSuperAdminPermissions;
