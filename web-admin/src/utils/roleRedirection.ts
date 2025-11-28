/**
 * 🎯 SYSTÈME DE REDIRECTION PAR RÔLE
 * 
 * Ce fichier définit les routes de dashboard pour chaque rôle
 * et fournit une fonction pour rediriger automatiquement un utilisateur
 * vers son interface appropriée selon son rôle.
 */

import type { UserRoleType } from '../types/auth';

/**
 * Mapping des rôles vers leurs dashboards respectifs
 */
export const ROLE_DASHBOARDS: Record<UserRoleType, string> = {
  12: '/superadmin/dashboard/global',      // SUPERADMIN
  11: '/admin-ecole/dashboard',            // ADMIN_ECOLE
  10: '/directeur/dashboard',              // DIRECTEUR
  9: '/comptable/dashboard',               // COMPTABLE
  8: '/secretaire/dashboard',              // SECRETAIRE
  7: '/directeur-discipline/dashboard',    // DIRECTEUR_DISCIPLINE
  6: '/directeur-etudes/dashboard',        // DIRECTEUR_ETUDES
  5: '/prefet/dashboard',                  // PREFET
  4: '/titulaire/dashboard',               // TITULAIRE
  3: '/enseignant/dashboard',              // ENSEIGNANT
  2: '/parent/dashboard',                  // PARENT
  1: '/eleve/dashboard',                   // ELEVE
};

/**
 * Noms lisibles des rôles
 */
export const ROLE_NAMES: Record<UserRoleType, string> = {
  12: 'SuperAdmin',
  11: 'Admin École',
  10: 'Directeur',
  9: 'Comptable',
  8: 'Secrétaire',
  7: 'Directeur Discipline',
  6: 'Directeur Études',
  5: 'Préfet',
  4: 'Titulaire',
  3: 'Enseignant',
  2: 'Parent',
  1: 'Élève',
};

/**
 * Récupère le dashboard approprié pour un rôle
 * @param role - Niveau hiérarchique du rôle (1-12)
 * @returns Path vers le dashboard du rôle
 */
export const getDashboardForRole = (role: UserRoleType): string => {
  const dashboard = ROLE_DASHBOARDS[role];
  
  if (!dashboard) {
    console.warn(`⚠️ Dashboard non défini pour le rôle ${role}, redirection par défaut`);
    return '/admin-ecole/dashboard'; // Fallback
  }
  
  return dashboard;
};

/**
 * Récupère le nom du rôle
 * @param role - Niveau hiérarchique du rôle (1-12)
 * @returns Nom lisible du rôle
 */
export const getRoleName = (role: UserRoleType): string => {
  return ROLE_NAMES[role] || `Rôle ${role}`;
};

/**
 * Vérifie si un utilisateur a accès à un path spécifique
 * @param userRole - Rôle de l'utilisateur
 * @param path - Path à vérifier
 * @returns true si l'utilisateur peut accéder au path
 */
export const canAccessPath = (userRole: UserRoleType, path: string): boolean => {
  // SuperAdmin a accès à tout
  if (userRole === 12) {
    return true;
  }
  
  // Vérifier si le path correspond au rôle de l'utilisateur
  const roleBasePath = ROLE_DASHBOARDS[userRole].split('/')[1]; // Ex: 'admin-ecole'
  const requestedBasePath = path.split('/')[1];
  
  return roleBasePath === requestedBasePath;
};

/**
 * Obtient le chemin de base pour un rôle
 * @param role - Niveau hiérarchique du rôle
 * @returns Chemin de base (ex: '/admin-ecole', '/enseignant')
 */
export const getBasePathForRole = (role: UserRoleType): string => {
  const dashboard = getDashboardForRole(role);
  return '/' + dashboard.split('/')[1]; // Extraire '/admin-ecole' de '/admin-ecole/dashboard'
};
