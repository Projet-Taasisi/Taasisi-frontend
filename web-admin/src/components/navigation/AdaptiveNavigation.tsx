import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole, type UserRoleType } from '../../types/auth';
import { 
  Building2, 
  Users, 
  GraduationCap, 
  BookOpen,
  UserCheck,
  PenTool,
  BarChart3,
  MessageSquare,
  DollarSign,
  Calendar,
  Shield,
  Settings,
  FileText,
  Calculator,
  ClipboardList,
  Target,
  Award
} from 'lucide-react';

interface NavigationItem {
  label: string;
  path: string;
  icon: React.ComponentType<{ className?: string; }>;
  roles: UserRoleType[];
  badge?: string;
  children?: NavigationItem[];
}

interface AdaptiveNavigationReturn {
  items: (NavigationItem & { badge?: string })[];
  userRole: UserRoleType;
  userName: string;
}

const useAdaptiveNavigation = (): AdaptiveNavigationReturn | null => {
  const { user, hasRole } = useAuth();

  if (!user) return null;

  const navigationItems: NavigationItem[] = [
    {
      label: 'Dashboard',
      path: '/dashboard',
      icon: BarChart3,
      roles: [
        UserRole.SUPERADMIN,
        UserRole.ADMIN,
        UserRole.DIRECTEUR,
        UserRole.COMPTABLE,
        UserRole.SECRETAIRE,
        UserRole.DIRECTEUR_DISCIPLINE,
        UserRole.DIRECTEUR_ETUDES,
        UserRole.PREFET,
        UserRole.TITULAIRE,
        UserRole.ENSEIGNANT,
        UserRole.PARENT,
        UserRole.ELEVE
      ]
    },
    
    // SUPERADMIN - Gestion globale
    {
      label: 'Gestion Écoles',
      path: '/schools',
      icon: Building2,
      roles: [UserRole.SUPERADMIN]
    },
    {
      label: 'Administration Globale',
      path: '/admin/global',
      icon: Shield,
      roles: [UserRole.SUPERADMIN],
      children: [
        { label: 'Utilisateurs Système', path: '/admin/users', icon: Users, roles: [UserRole.SUPERADMIN] },
        { label: 'Configuration', path: '/admin/config', icon: Settings, roles: [UserRole.SUPERADMIN] },
        { label: 'Rapports Consolidés', path: '/admin/reports', icon: BarChart3, roles: [UserRole.SUPERADMIN] }
      ]
    },

    // ADMIN_ECOLE - Gestion école
    {
      label: 'Gestion École',
      path: '/school-management',
      icon: Building2,
      roles: [UserRole.ADMIN],
      children: [
        { label: 'Élèves', path: '/students', icon: GraduationCap, roles: [UserRole.ADMIN] },
        { label: 'Enseignants', path: '/teachers', icon: Users, roles: [UserRole.ADMIN] },
        { label: 'Classes', path: '/classes', icon: BookOpen, roles: [UserRole.ADMIN] },
        { label: 'Personnel', path: '/staff', icon: Users, roles: [UserRole.ADMIN] }
      ]
    },

    // DIRECTEUR - Direction stratégique
    {
      label: 'Direction',
      path: '/direction',
      icon: Target,
      roles: [UserRole.DIRECTEUR],
      children: [
        { label: 'Rapports Exécutifs', path: '/executive-reports', icon: BarChart3, roles: [UserRole.DIRECTEUR] },
        { label: 'Projets Stratégiques', path: '/strategic-projects', icon: Target, roles: [UserRole.DIRECTEUR] },
        { label: 'Budget & Finances', path: '/budget', icon: DollarSign, roles: [UserRole.DIRECTEUR] },
        { label: 'Relations Externes', path: '/external-relations', icon: MessageSquare, roles: [UserRole.DIRECTEUR] }
      ]
    },

    // COMPTABLE - Finances
    {
      label: 'Finances',
      path: '/finance',
      icon: DollarSign,
      roles: [UserRole.COMPTABLE, UserRole.ADMIN, UserRole.DIRECTEUR],
      children: [
        { label: 'Paiements', path: '/finance/payments', icon: DollarSign, roles: [UserRole.COMPTABLE] },
        { label: 'Facturation', path: '/finance/invoices', icon: FileText, roles: [UserRole.COMPTABLE] },
        { label: 'Frais Scolaires', path: '/finance/fees', icon: Calculator, roles: [UserRole.COMPTABLE] },
        { label: 'Rapports Financiers', path: '/finance/reports', icon: BarChart3, roles: [UserRole.COMPTABLE] }
      ]
    },

    // SECRETAIRE - Administration
    {
      label: 'Secrétariat',
      path: '/secretariat',
      icon: ClipboardList,
      roles: [UserRole.SECRETAIRE, UserRole.ADMIN],
      children: [
        { label: 'Inscriptions', path: '/admin/inscriptions', icon: UserCheck, roles: [UserRole.SECRETAIRE] },
        { label: 'Documents', path: '/admin/documents', icon: FileText, roles: [UserRole.SECRETAIRE] },
        { label: 'Rendez-vous', path: '/admin/appointments', icon: Calendar, roles: [UserRole.SECRETAIRE] },
        { label: 'Archives', path: '/admin/archives', icon: FileText, roles: [UserRole.SECRETAIRE] }
      ]
    },

    // ENSEIGNANT - Pédagogie
    {
      label: 'Enseignement',
      path: '/teaching',
      icon: BookOpen,
      roles: [UserRole.ENSEIGNANT, UserRole.TITULAIRE, UserRole.DIRECTEUR_ETUDES],
      children: [
        { label: 'Mes Classes', path: '/my-classes', icon: Users, roles: [UserRole.ENSEIGNANT, UserRole.TITULAIRE] },
        { label: 'Présences', path: '/attendance', icon: UserCheck, roles: [UserRole.ENSEIGNANT, UserRole.TITULAIRE] },
        { label: 'Notes & Évaluations', path: '/grades', icon: PenTool, roles: [UserRole.ENSEIGNANT, UserRole.TITULAIRE] },
        { label: 'Emploi du Temps', path: '/schedule', icon: Calendar, roles: [UserRole.ENSEIGNANT] }
      ]
    },

    // DIRECTEUR_ETUDES - Pédagogie avancée
    {
      label: 'Direction Études',
      path: '/academic-direction',
      icon: Award,
      roles: [UserRole.DIRECTEUR_ETUDES],
      children: [
        { label: 'Programmes Scolaires', path: '/academic/programs', icon: BookOpen, roles: [UserRole.DIRECTEUR_ETUDES] },
        { label: 'Évaluations', path: '/academic/evaluations', icon: PenTool, roles: [UserRole.DIRECTEUR_ETUDES] },
        { label: 'Bulletins', path: '/academic/bulletins', icon: FileText, roles: [UserRole.DIRECTEUR_ETUDES] },
        { label: 'Statistiques Académiques', path: '/academic/stats', icon: BarChart3, roles: [UserRole.DIRECTEUR_ETUDES] }
      ]
    },

    // DIRECTEUR_DISCIPLINE - Discipline
    {
      label: 'Discipline',
      path: '/discipline',
      icon: Shield,
      roles: [UserRole.DIRECTEUR_DISCIPLINE, UserRole.PREFET],
      children: [
        { label: 'Suivi Présences', path: '/discipline/attendance', icon: UserCheck, roles: [UserRole.DIRECTEUR_DISCIPLINE] },
        { label: 'Sanctions', path: '/discipline/sanctions', icon: Shield, roles: [UserRole.DIRECTEUR_DISCIPLINE] },
        { label: 'Rapports Discipline', path: '/discipline/reports', icon: BarChart3, roles: [UserRole.DIRECTEUR_DISCIPLINE] }
      ]
    },

    // Communications
    {
      label: 'Communications',
      path: '/communications',
      icon: MessageSquare,
      roles: [
        UserRole.ADMIN,
        UserRole.DIRECTEUR,
        UserRole.SECRETAIRE,
        UserRole.DIRECTEUR_ETUDES,
        UserRole.DIRECTEUR_DISCIPLINE,
        UserRole.PREFET,
        UserRole.ENSEIGNANT,
        UserRole.PARENT
      ]
    },

    // Rapports
    {
      label: 'Rapports',
      path: '/reports',
      icon: BarChart3,
      roles: [
        UserRole.SUPERADMIN,
        UserRole.ADMIN,
        UserRole.DIRECTEUR,
        UserRole.COMPTABLE,
        UserRole.DIRECTEUR_ETUDES,
        UserRole.DIRECTEUR_DISCIPLINE,
        UserRole.PREFET
      ]
    },

    // PARENT - Suivi enfants
    {
      label: 'Mes Enfants',
      path: '/my-children',
      icon: Users,
      roles: [UserRole.PARENT],
      children: [
        { label: 'Notes & Bulletins', path: '/parent/grades', icon: PenTool, roles: [UserRole.PARENT] },
        { label: 'Présences', path: '/parent/attendance', icon: UserCheck, roles: [UserRole.PARENT] },
        { label: 'Emploi du Temps', path: '/parent/schedule', icon: Calendar, roles: [UserRole.PARENT] },
        { label: 'Communications', path: '/parent/messages', icon: MessageSquare, roles: [UserRole.PARENT] }
      ]
    },

    // ELEVE - Consultation
    {
      label: 'Mon Parcours',
      path: '/my-journey',
      icon: GraduationCap,
      roles: [UserRole.ELEVE],
      children: [
        { label: 'Mes Notes', path: '/student/grades', icon: PenTool, roles: [UserRole.ELEVE] },
        { label: 'Mes Présences', path: '/student/attendance', icon: UserCheck, roles: [UserRole.ELEVE] },
        { label: 'Mon Emploi du Temps', path: '/student/schedule', icon: Calendar, roles: [UserRole.ELEVE] }
      ]
    },

    // Paramètres (tous)
    {
      label: 'Paramètres',
      path: '/settings',
      icon: Settings,
      roles: [
        UserRole.SUPERADMIN,
        UserRole.ADMIN,
        UserRole.DIRECTEUR,
        UserRole.COMPTABLE,
        UserRole.SECRETAIRE,
        UserRole.DIRECTEUR_DISCIPLINE,
        UserRole.DIRECTEUR_ETUDES,
        UserRole.PREFET,
        UserRole.TITULAIRE,
        UserRole.ENSEIGNANT,
        UserRole.PARENT,
        UserRole.ELEVE
      ]
    }
  ];

  const getVisibleItems = (items: NavigationItem[]): NavigationItem[] => {
    return items.filter(item => {
      const hasAccess = item.roles.some(role => hasRole(role));
      if (hasAccess && item.children) {
        item.children = getVisibleItems(item.children);
      }
      return hasAccess;
    });
  };

  const visibleItems = getVisibleItems(navigationItems);

  const getPriorityBadge = (item: NavigationItem): string | undefined => {
    // Badges contextuels selon le rôle
    if (item.path === '/attendance' && hasRole([UserRole.ENSEIGNANT])) {
      return 'Urgent';
    }
    if (item.path === '/grades' && hasRole([UserRole.ENSEIGNANT])) {
      return '23';
    }
    if (item.path === '/finance/payments' && hasRole([UserRole.COMPTABLE])) {
      return '127';
    }
    if (item.path === '/admin/inscriptions' && hasRole([UserRole.SECRETAIRE])) {
      return '23';
    }
    return item.badge;
  };

  return {
    items: visibleItems.map(item => ({
      ...item,
      badge: getPriorityBadge(item)
    })),
    userRole: user.role,
    userName: `${user.first_name} ${user.last_name}`
  };
};

export default useAdaptiveNavigation;
export type { NavigationItem, AdaptiveNavigationReturn };
