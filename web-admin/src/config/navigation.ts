import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  UserCheck,
  MessageSquare,
  BarChart3,
  Settings,
  School,
  CreditCard,
  Shield,
  Calendar,
  FileText,
  Bell,
  Package
} from 'lucide-react';
import type { NavigationConfig } from '../types/navigation';
import { UserRole } from '../types/auth';

// Configuration de navigation spéciale pour SUPERADMIN
export const superAdminNavigationConfig: NavigationConfig = {
  sections: [
    {
      id: 'superadmin',
      label: 'Administration Globale',
      items: [
        {
          id: 'dashboard',
          label: 'Tableau de Bord Global',
          path: '/dashboard',
          icon: LayoutDashboard,
          requiredRoles: [UserRole.SUPERADMIN],
          description: 'Vue d\'ensemble de tous les établissements'
        },
        {
          id: 'schools',
          label: 'Gestion des Écoles',
          path: '/schools',
          icon: School,
          requiredRoles: [UserRole.SUPERADMIN],
          description: 'Administration multi-établissements'
        },
        {
          id: 'global-users',
          label: 'Utilisateurs Globaux',
          path: '/global-users',
          icon: Users,
          requiredRoles: [UserRole.SUPERADMIN],
          description: 'Gestion des utilisateurs système'
        },
        {
          id: 'analytics',
          label: 'Analytics Globales',
          path: '/analytics',
          icon: BarChart3,
          requiredRoles: [UserRole.SUPERADMIN],
          description: 'Analyses multi-établissements'
        },
        {
          id: 'system-settings',
          label: 'Configuration Système',
          path: '/system-settings',
          icon: Settings,
          requiredRoles: [UserRole.SUPERADMIN],
          description: 'Paramètres globaux du système'
        }
      ]
    }
  ]
};

export const navigationConfig: NavigationConfig = {
  sections: [
    {
      id: 'main',
      label: 'Principal',
      items: [
        {
          id: 'dashboard',
          label: 'Tableau de bord',
          path: '/dashboard',
          icon: LayoutDashboard,
          requiredRoles: [
            UserRole.ADMIN,
            UserRole.DIRECTEUR,
            UserRole.DIRECTEUR_ETUDES,
            UserRole.DIRECTEUR_DISCIPLINE,
            UserRole.COMPTABLE,
            UserRole.SECRETAIRE,
            UserRole.PREFET,
            UserRole.TITULAIRE,
            UserRole.ENSEIGNANT,
            UserRole.PARENT,
            UserRole.ELEVE
          ],
          description: 'Vue d\'ensemble de l\'établissement'
        }
      ]
    },
    {
      id: 'academic',
      label: 'Académique',
      items: [
        {
          id: 'users',
          label: 'Utilisateurs',
          path: '/users',
          icon: Users,
          requiredRoles: [
            UserRole.SUPERADMIN,
            UserRole.ADMIN,
            UserRole.DIRECTEUR,
            UserRole.SECRETAIRE
          ],
          description: 'Gestion des utilisateurs du système'
        },
        {
          id: 'students',
          label: 'Élèves',
          path: '/students',
          icon: GraduationCap,
          requiredRoles: [
            UserRole.SUPERADMIN,
            UserRole.ADMIN,
            UserRole.DIRECTEUR,
            UserRole.DIRECTEUR_ETUDES,
            UserRole.SECRETAIRE,
            UserRole.TITULAIRE,
            UserRole.ENSEIGNANT
          ],
          description: 'Gestion des élèves et inscriptions'
        },
        {
          id: 'teachers',
          label: 'Enseignants',
          path: '/teachers',
          icon: Users,
          requiredRoles: [
            UserRole.SUPERADMIN,
            UserRole.ADMIN,
            UserRole.DIRECTEUR,
            UserRole.DIRECTEUR_ETUDES,
            UserRole.SECRETAIRE
          ],
          description: 'Gestion du corps enseignant'
        },
        {
          id: 'classes',
          label: 'Classes',
          path: '/classes',
          icon: Users,
          requiredRoles: [
            UserRole.ADMIN,
            UserRole.DIRECTEUR,
            UserRole.ENSEIGNANT,
            UserRole.SECRETAIRE
          ],
          description: 'Organisation des classes et matières'
        },
        {
          id: 'events',
          label: 'Événements',
          path: '/events',
          icon: Calendar,
          requiredRoles: [
            UserRole.ADMIN,
            UserRole.DIRECTEUR,
            UserRole.DIRECTEUR_ETUDES,
            UserRole.SECRETAIRE
          ],
          description: 'Gestion des événements scolaires'
        }
      ]
    },
    {
      id: 'attendance',
      label: 'Présences & Discipline',
      items: [
        {
          id: 'attendance',
          label: 'Présences',
          path: '/attendance',
          icon: UserCheck,
          requiredRoles: [
            UserRole.SUPERADMIN,
            UserRole.ADMIN,
            UserRole.DIRECTEUR,
            UserRole.DIRECTEUR_ETUDES,
            UserRole.SECRETAIRE,
            UserRole.PREFET,
            UserRole.TITULAIRE,
            UserRole.ENSEIGNANT
          ],
          description: 'Suivi des présences et absences'
        },
        {
          id: 'discipline',
          label: 'Discipline',
          path: '/discipline',
          icon: Shield,
          requiredRoles: [
            UserRole.SUPERADMIN,
            UserRole.ADMIN,
            UserRole.DIRECTEUR,
            UserRole.DIRECTEUR_DISCIPLINE,
            UserRole.PREFET,
            UserRole.TITULAIRE
          ],
          description: 'Gestion disciplinaire et sanctions'
        }
      ]
    },
    {
      id: 'evaluation',
      label: 'Évaluation',
      items: [
        {
          id: 'grades',
          label: 'Notes',
          path: '/grades',
          icon: BookOpen,
          requiredRoles: [
            UserRole.SUPERADMIN,
            UserRole.ADMIN,
            UserRole.DIRECTEUR,
            UserRole.DIRECTEUR_ETUDES,
            UserRole.SECRETAIRE,
            UserRole.TITULAIRE,
            UserRole.ENSEIGNANT,
            UserRole.PARENT,
            UserRole.ELEVE
          ],
          description: 'Saisie et consultation des notes'
        },
        {
          id: 'bulletins',
          label: 'Bulletins',
          path: '/bulletins',
          icon: FileText,
          requiredRoles: [
            UserRole.SUPERADMIN,
            UserRole.ADMIN,
            UserRole.DIRECTEUR,
            UserRole.DIRECTEUR_ETUDES,
            UserRole.SECRETAIRE,
            UserRole.TITULAIRE,
            UserRole.ENSEIGNANT,
            UserRole.PARENT,
            UserRole.ELEVE
          ],
          description: 'Génération et consultation des bulletins'
        }
      ]
    },
    {
      id: 'communication',
      label: 'Communication',
      items: [
        {
          id: 'communications',
          label: 'Messages',
          path: '/communications',
          icon: MessageSquare,
          requiredRoles: [
            UserRole.SUPERADMIN,
            UserRole.ADMIN,
            UserRole.DIRECTEUR,
            UserRole.DIRECTEUR_ETUDES,
            UserRole.DIRECTEUR_DISCIPLINE,
            UserRole.SECRETAIRE,
            UserRole.PREFET,
            UserRole.TITULAIRE,
            UserRole.ENSEIGNANT,
            UserRole.PARENT
          ],
          description: 'Messagerie et communications'
        },
        {
          id: 'notifications',
          label: 'Notifications',
          path: '/notifications',
          icon: Bell,
          requiredRoles: [
            UserRole.SUPERADMIN,
            UserRole.ADMIN,
            UserRole.DIRECTEUR,
            UserRole.SECRETAIRE
          ],
          description: 'Gestion des notifications système'
        }
      ]
    },
    {
      id: 'finance',
      label: 'Finance',
      items: [
        {
          id: 'finance',
          label: 'Comptabilité',
          path: '/finance',
          icon: CreditCard,
          requiredRoles: [
            UserRole.SUPERADMIN,
            UserRole.ADMIN,
            UserRole.DIRECTEUR,
            UserRole.COMPTABLE,
            UserRole.SECRETAIRE
          ],
          description: 'Gestion financière et frais scolaires'
        },
        {
          id: 'payments',
          label: 'Paiements',
          path: '/payments',
          icon: CreditCard,
          requiredRoles: [
            UserRole.SUPERADMIN,
            UserRole.ADMIN,
            UserRole.DIRECTEUR,
            UserRole.COMPTABLE,
            UserRole.SECRETAIRE,
            UserRole.PARENT
          ],
          description: 'Suivi des paiements et factures'
        }
      ]
    },
    {
      id: 'resources',
      label: 'Ressources',
      items: [
        {
          id: 'resources',
          label: 'Gestion des Ressources',
          path: '/admin-ecole/ressources',
          icon: Package,
          requiredRoles: [
            UserRole.SUPERADMIN,
            UserRole.ADMIN,
            UserRole.DIRECTEUR,
            UserRole.SECRETAIRE
          ],
          description: 'Gestion de l\'inventaire et des ressources'
        }
      ]
    },
    {
      id: 'reports',
      label: 'Rapports & Analytics',
      items: [
        {
          id: 'reports',
          label: 'Rapports',
          path: '/reports',
          icon: BarChart3,
          requiredRoles: [
            UserRole.SUPERADMIN,
            UserRole.ADMIN,
            UserRole.DIRECTEUR,
            UserRole.DIRECTEUR_ETUDES,
            UserRole.DIRECTEUR_DISCIPLINE,
            UserRole.COMPTABLE,
            UserRole.SECRETAIRE
          ],
          description: 'Rapports et statistiques'
        },
        {
          id: 'analytics',
          label: 'Analytics',
          path: '/analytics',
          icon: BarChart3,
          requiredRoles: [
            UserRole.SUPERADMIN,
            UserRole.ADMIN,
            UserRole.DIRECTEUR
          ],
          description: 'Analyses avancées et métriques'
        }
      ]
    },
    {
      id: 'system',
      label: 'Système',
      items: [
        {
          id: 'calendar',
          label: 'Calendrier',
          path: '/calendar',
          icon: Calendar,
          requiredRoles: [
            UserRole.SUPERADMIN,
            UserRole.ADMIN,
            UserRole.DIRECTEUR,
            UserRole.DIRECTEUR_ETUDES,
            UserRole.SECRETAIRE,
            UserRole.TITULAIRE,
            UserRole.ENSEIGNANT,
            UserRole.PARENT,
            UserRole.ELEVE
          ],
          description: 'Calendrier scolaire et événements'
        },
        {
          id: 'settings',
          label: 'Paramètres',
          path: '/settings',
          icon: Settings,
          requiredRoles: [
            UserRole.SUPERADMIN,
            UserRole.ADMIN,
            UserRole.DIRECTEUR,
            UserRole.SECRETAIRE
          ],
          description: 'Configuration du système'
        }
      ]
    }
  ]
};
