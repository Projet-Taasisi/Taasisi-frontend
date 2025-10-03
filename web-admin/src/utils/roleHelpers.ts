import { UserRole, type UserRoleType } from '../types/auth';

// Fonction pour obtenir le label d'un rôle
export const getRoleLabel = (role: UserRoleType): string => {
  const roleLabels = {
    [UserRole.ELEVE]: 'Élève',
    [UserRole.PARENT]: 'Parent',
    [UserRole.ENSEIGNANT]: 'Enseignant',
    [UserRole.TITULAIRE]: 'Titulaire',
    [UserRole.PREFET]: 'Préfet',
    [UserRole.DIRECTEUR_ETUDES]: 'Directeur des Études',
    [UserRole.DIRECTEUR_DISCIPLINE]: 'Directeur de Discipline',
    [UserRole.SECRETAIRE]: 'Secrétaire',
    [UserRole.COMPTABLE]: 'Comptable',
    [UserRole.DIRECTEUR]: 'Directeur',
    [UserRole.ADMIN]: 'Administrateur',
    [UserRole.SUPERADMIN]: 'Super Administrateur'
  };
  
  return roleLabels[role] || 'Rôle inconnu';
};

// Fonction pour obtenir la couleur d'un rôle
export const getRoleColor = (role: UserRoleType): string => {
  const roleColors = {
    [UserRole.ELEVE]: 'bg-blue-100 text-blue-800',
    [UserRole.PARENT]: 'bg-green-100 text-green-800',
    [UserRole.ENSEIGNANT]: 'bg-yellow-100 text-yellow-800',
    [UserRole.TITULAIRE]: 'bg-orange-100 text-orange-800',
    [UserRole.PREFET]: 'bg-purple-100 text-purple-800',
    [UserRole.DIRECTEUR_ETUDES]: 'bg-indigo-100 text-indigo-800',
    [UserRole.DIRECTEUR_DISCIPLINE]: 'bg-pink-100 text-pink-800',
    [UserRole.SECRETAIRE]: 'bg-gray-100 text-gray-800',
    [UserRole.COMPTABLE]: 'bg-teal-100 text-teal-800',
    [UserRole.DIRECTEUR]: 'bg-red-100 text-red-800',
    [UserRole.ADMIN]: 'bg-purple-100 text-purple-800',
    [UserRole.SUPERADMIN]: 'bg-red-100 text-red-800'
  };
  
  return roleColors[role] || 'bg-gray-100 text-gray-800';
};
