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
  Database,
  Activity,
  UserCheck,
  Building2,
  Cog,
  FileText,
  X,
  Menu
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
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
  children?: NavigationItem[];
}

const navigationItems: NavigationItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard Global',
    icon: LayoutDashboard,
    path: '/superadmin/dashboard/global',
    badge: 'LIVE'
  },
  {
    id: 'schools',
    label: 'Gestion des Écoles',
    icon: School,
    children: [
      {
        id: 'schools-list',
        label: 'Liste des Écoles',
        icon: Building2,
        path: '/superadmin/ecoles',
      },
      {
        id: 'schools-create',
        label: 'Créer École',
        icon: School,
        path: '/superadmin/ecoles/create',
      },
      {
        id: 'schools-stats',
        label: 'Statistiques',
        icon: BarChart3,
        path: '/superadmin/ecoles/stats',
      }
    ]
  },
  {
    id: 'admins',
    label: 'Admins École',
    icon: Users,
    children: [
      {
        id: 'admins-list',
        label: 'Liste des Admins',
        icon: UserCheck,
        path: '/superadmin/admins-ecoles',
      },
      {
        id: 'admins-create',
        label: 'Créer Admin',
        icon: Users,
        path: '/superadmin/admins-ecoles/create',
      },
      {
        id: 'admins-permissions',
        label: 'Permissions',
        icon: Shield,
        path: '/superadmin/admins-ecoles/permissions',
      }
    ]
  },
  {
    id: 'monitoring',
    label: 'Monitoring Système',
    icon: Monitor,
    badge: 'REAL-TIME',
    children: [
      {
        id: 'monitoring-overview',
        label: 'Vue d\'ensemble',
        icon: Activity,
        path: '/superadmin/monitoring',
      },
      {
        id: 'monitoring-logs',
        label: 'Logs Temps Réel',
        icon: FileText,
        path: '/superadmin/monitoring/logs',
      },
      {
        id: 'monitoring-performance',
        label: 'Performance',
        icon: BarChart3,
        path: '/superadmin/monitoring/performance',
      }
    ]
  },
  {
    id: 'configuration',
    label: 'Configuration',
    icon: Settings,
    children: [
      {
        id: 'config-global',
        label: 'Paramètres Globaux',
        icon: Globe,
        path: '/superadmin/configuration',
      },
      {
        id: 'config-services',
        label: 'Services Externes',
        icon: Cog,
        path: '/superadmin/configuration/services',
      },
      {
        id: 'config-templates',
        label: 'Templates',
        icon: FileText,
        path: '/superadmin/configuration/templates',
      }
    ]
  },
  {
    id: 'reports',
    label: 'Rapports Consolidés',
    icon: BarChart3,
    path: '/superadmin/rapports',
  }
];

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
                item.badge === 'REAL-TIME' && 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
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
                  Contrôle Global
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
          {navigationItems.map(item => renderNavigationItem(item))}
        </nav>

        {/* User Info & Logout */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-700">
          {!isCollapsed ? (
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full">
                  <span className="text-sm font-semibold text-white">
                    {user?.first_name?.charAt(0)}{user?.last_name?.charAt(0)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                    {user?.first_name} {user?.last_name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    {user?.email}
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
                  {user?.first_name?.charAt(0)}{user?.last_name?.charAt(0)}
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
