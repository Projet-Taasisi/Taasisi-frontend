import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  Crown, 
  LayoutDashboard, 
  School, 
  Users, 
  Monitor, 
  Settings, 
  BarChart3,
  ChevronDown,
  ChevronRight,
  Globe,
  Shield,
  Activity,
  UserCheck,
  Building2,
  Cog,
  FileText,
  X,
  Menu,
  // Nouvelles icones
  CreditCard,
  DollarSign,
  Megaphone,
  ClipboardList,
  Sparkles,
  UsersRound
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useSuperAdminPermissions } from '../../hooks/useSuperAdminPermissions';
import { clsx } from 'clsx';

interface SuperAdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

interface NavigationItem {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  path?: string;
  badge?: string;
  // Clé de permission requise pour afficher cet item
  permissionKey?: string;
  children?: NavigationItem[];
}

/**
 * Configuration des items de navigation avec leurs permissions requises.
 * Si `permissionKey` est défini, l'item ne sera visible que si la permission est accordée.
 */
const navigationItems: NavigationItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard Global',
    icon: LayoutDashboard,
    path: '/superadmin/dashboard/global',
    badge: 'LIVE',
    permissionKey: 'dashboard',
  },
  {
    id: 'schools',
    label: 'Gestion des Écoles',
    icon: School,
    permissionKey: 'ecoles_list',
    children: [
      {
        id: 'schools-list',
        label: 'Liste des Écoles',
        icon: Building2,
        path: '/superadmin/ecoles',
        permissionKey: 'ecoles_list',
      },
      {
        id: 'schools-create',
        label: 'Créer École',
        icon: School,
        path: '/superadmin/ecoles/create',
        permissionKey: 'ecoles_create',
      },
      {
        id: 'schools-stats',
        label: 'Statistiques',
        icon: BarChart3,
        path: '/superadmin/ecoles/stats',
        permissionKey: 'ecoles_stats',
      }
    ]
  },
  {
    id: 'admins',
    label: 'Admins École',
    icon: Users,
    permissionKey: 'admins_list',
    children: [
      {
        id: 'admins-list',
        label: 'Liste des Admins',
        icon: UserCheck,
        path: '/superadmin/admins-ecoles',
        permissionKey: 'admins_list',
      },
      {
        id: 'admins-create',
        label: 'Créer Admin',
        icon: Users,
        path: '/superadmin/admins-ecoles/create',
        permissionKey: 'admins_create',
      },
      {
        id: 'admins-permissions',
        label: 'Permissions',
        icon: Shield,
        path: '/superadmin/admins-ecoles/permissions',
        permissionKey: 'admins_permissions',
      }
    ]
  },
  {
    id: 'monitoring',
    label: 'Monitoring Système',
    icon: Monitor,
    badge: 'REAL-TIME',
    permissionKey: 'monitoring',
    children: [
      {
        id: 'monitoring-overview',
        label: 'Vue d\'ensemble',
        icon: Activity,
        path: '/superadmin/monitoring',
        permissionKey: 'monitoring',
      },
      {
        id: 'monitoring-logs',
        label: 'Logs Temps Réel',
        icon: FileText,
        path: '/superadmin/monitoring/logs',
        permissionKey: 'monitoring',
      },
      {
        id: 'monitoring-performance',
        label: 'Performance',
        icon: BarChart3,
        path: '/superadmin/monitoring/performance',
        permissionKey: 'monitoring',
      }
    ]
  },
  {
    id: 'configuration',
    label: 'Configuration',
    icon: Settings,
    permissionKey: 'configuration',
    children: [
      {
        id: 'config-global',
        label: 'Paramètres Globaux',
        icon: Globe,
        path: '/superadmin/configuration',
        permissionKey: 'configuration',
      },
      {
        id: 'config-services',
        label: 'Services Externes',
        icon: Cog,
        path: '/superadmin/configuration/services',
        permissionKey: 'configuration',
      },
      {
        id: 'config-templates',
        label: 'Templates',
        icon: FileText,
        path: '/superadmin/configuration/templates',
        permissionKey: 'configuration',
      }
    ]
  },
  {
    id: 'reports',
    label: 'Rapports Consolidés',
    icon: BarChart3,
    path: '/superadmin/rapports',
    permissionKey: 'rapports',
  },
  // ============= NOUVELLES SECTIONS =============
  {
    id: 'subscriptions-section',
    label: 'Abonnements & Facturation',
    icon: CreditCard,
    badge: 'NEW',
    permissionKey: 'abonnements',
    children: [
      {
        id: 'subscriptions-list',
        label: 'Gestion Abonnements',
        icon: CreditCard,
        path: '/superadmin/subscriptions',
        permissionKey: 'abonnements',
      },
      {
        id: 'payments-history',
        label: 'Historique Paiements',
        icon: DollarSign,
        path: '/superadmin/payments',
        permissionKey: 'paiements',
      },
    ],
  },
  {
    id: 'governance',
    label: 'Gouvernance',
    icon: Shield,
    permissionKey: 'audit_logs',
    children: [
      {
        id: 'audit-logs',
        label: 'Logs d\'Audit',
        icon: ClipboardList,
        path: '/superadmin/audit-logs',
        permissionKey: 'audit_logs',
      },
      {
        id: 'broadcast-center',
        label: 'Centre de Broadcast',
        icon: Megaphone,
        path: '/superadmin/broadcast',
        permissionKey: 'broadcast',
      },
    ],
  },
  {
    id: 'team-management',
    label: 'Gestion de l\'Équipe',
    icon: UsersRound,
    path: '/superadmin/team',
    permissionKey: 'team_management',
  },
  {
    id: 'dashboard-v2',
    label: 'Dashboard V2',
    icon: Sparkles,
    path: '/superadmin/dashboard/v2',
    badge: 'BETA',
    permissionKey: 'dashboard_v2',
  },
];

/**
 * Filtre les items de navigation selon les permissions de l'utilisateur.
 */
function filterNavigationItems(
  items: NavigationItem[],
  permissions: Record<string, boolean>
): NavigationItem[] {
  return items
    .filter(item => {
      // Si pas de clé de permission, toujours visible
      if (!item.permissionKey) return true;
      // Sinon, vérifier la permission
      return permissions[item.permissionKey] === true;
    })
    .map(item => {
      // Filtrer récursivement les enfants
      if (item.children) {
        const filteredChildren = filterNavigationItems(item.children, permissions);
        // Si tous les enfants sont filtrés, masquer le parent aussi
        if (filteredChildren.length === 0 && item.permissionKey) return null;
        return { ...item, children: filteredChildren };
      }
      return item;
    })
    .filter((item): item is NavigationItem => item !== null);
}

const SuperAdminSidebar: React.FC<SuperAdminSidebarProps> = ({
  isOpen,
  onClose,
  isCollapsed,
  onToggleCollapse,
}) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [expandedItems, setExpandedItems] = useState<Set<string>>(
    new Set(['dashboard', 'schools', 'admins'])
  );
  
  // Utilisation du hook centralisé pour les permissions
  const { profile, permissions, loading, niveauLabel } = useSuperAdminPermissions();

  // Filtrer les items de navigation selon les permissions
  const filteredNavItems = filterNavigationItems(navigationItems, permissions || {});

  const toggleExpanded = (itemId: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedItems(newExpanded);
  };

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const renderNavigationItem = (item: NavigationItem, level: number = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.has(item.id);
    const isItemActive = item.path ? isActive(item.path) : false;
    const hasActiveChild = hasChildren && item.children!.some(child => 
      child.path ? isActive(child.path) : false
    );

    const itemClasses = clsx(
      'flex items-center w-full px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200',
      'hover:bg-blue-50 dark:hover:bg-slate-700',
      {
        'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300': isItemActive || hasActiveChild,
        'text-slate-600 dark:text-slate-300': !isItemActive && !hasActiveChild,
        'pl-6': level === 1,
        'justify-center': isCollapsed && level === 0,
      }
    );

    const content = (
      <>
        <item.icon className={clsx('flex-shrink-0', {
          'w-5 h-5': level === 0,
          'w-4 h-4': level === 1,
          'mr-3': !isCollapsed || level === 1,
        })} />
        
        {(!isCollapsed || level === 1) && (
          <>
            <span className="flex-1 text-left">{item.label}</span>
            
            {item.badge && (
              <span className={clsx(
                'px-2 py-1 text-xs font-semibold rounded-full',
                item.badge === 'LIVE' && 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
                item.badge === 'REAL-TIME' && 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
                item.badge === 'NEW' && 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300',
                item.badge === 'BETA' && 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
              )}>
                {item.badge}
              </span>
            )}
            
            {hasChildren && (
              <span
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleExpanded(item.id);
                }}
                className="p-1 hover:bg-blue-200 dark:hover:bg-slate-600 rounded cursor-pointer"
              >
                {isExpanded ? (
                  <ChevronDown className="w-5 h-5" />
                ) : (
                  <ChevronRight className="w-5 h-5" />
                )}
              </span>
            )}
          </>
        )}
      </>
    );

    return (
      <div key={item.id}>
        {item.path ? (
          <NavLink to={item.path} className={itemClasses} onClick={onClose}>
            {content}
          </NavLink>
        ) : (
          <button
            className={itemClasses}
            onClick={() => hasChildren && toggleExpanded(item.id)}
          >
            {content}
          </button>
        )}
        
        {hasChildren && isExpanded && (!isCollapsed || level === 1) && (
          <div className="mt-1 space-y-1">
            {item.children!.map(child => renderNavigationItem(child, 1))}
          </div>
        )}
      </div>
    );
  };

  // Afficher un squelette de chargement pendant le fetch initial du profil
  if (loading && !profile) {
    return (
      <div className={clsx(
        'fixed inset-y-0 left-0 z-30 flex flex-col bg-white dark:bg-slate-800 shadow-xl transition-all duration-300 ease-in-out lg:static lg:translate-x-0',
        { 'w-72': !isCollapsed, 'w-20': isCollapsed }
      )}>
        <div className="flex items-center justify-center h-full">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
            <div className="animate-pulse text-slate-400 font-medium">Initialisation...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Sidebar */}
      <div className={clsx(
        'fixed inset-y-0 left-0 z-30 flex flex-col bg-white dark:bg-slate-800 shadow-xl transition-all duration-300 ease-in-out lg:static lg:translate-x-0',
        {
          'translate-x-0': isOpen,
          '-translate-x-full': !isOpen,
          'w-72': !isCollapsed,
          'w-20': isCollapsed,
        }
      )}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700">
          <div className={clsx('flex items-center', {
            'justify-center': isCollapsed
          })}>
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
              <Crown className="w-7 h-7 text-white" />
            </div>
            {!isCollapsed && (
              <div className="ml-3">
                <h1 className="text-lg font-bold text-slate-900 dark:text-white">
                  SUPERADMIN
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {niveauLabel || 'Contrôle Global'}
                </p>
              </div>
            )}
          </div>
          
          {/* Boutons de contrôle */}
          <div className="flex items-center space-x-1">
            {!isCollapsed && (
              <button
                onClick={onClose}
                className="p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 lg:hidden"
              >
                <X className="w-6 h-6" />
              </button>
            )}
            <button
              onClick={onToggleCollapse}
              className="hidden lg:block p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {filteredNavItems.map(item => renderNavigationItem(item))}
        </nav>

        {/* User Info & Logout */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-700">
          {!isCollapsed ? (
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full">
                  <span className="text-sm font-semibold text-white">
                    {profile?.prenom?.charAt(0) || user?.firstName?.charAt(0)}
                    {profile?.nom?.charAt(0) || user?.lastName?.charAt(0)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                    {profile?.nom_complet || `${user?.firstName} ${user?.lastName}`}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {niveauLabel || 'SuperAdmin'}
                  </p>
                </div>
              </div>
              
              <button
                onClick={() => logout()}
                className="w-full flex items-center justify-center px-3 py-2 text-sm font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
              >
                <Shield className="w-5 h-5 mr-2" />
                Déconnexion Sécurisée
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center space-y-2">
              <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full">
                <span className="text-sm font-semibold text-white">
                  {profile?.prenom?.charAt(0) || user?.firstName?.charAt(0)}
                  {profile?.nom?.charAt(0) || user?.lastName?.charAt(0)}
                </span>
              </div>
              <button
                onClick={() => logout()}
                className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                title="Déconnexion"
              >
                <Shield className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default SuperAdminSidebar;
