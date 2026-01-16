import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  School, 
  Users, 
  GraduationCap, 
  BookOpen, 
  Calendar, 
  Settings, 
  FileText, 
  UserCheck, 
  ChevronDown, 
  ChevronRight, 
  LogOut, 
  X,
  Menu,
  LayoutDashboard,
  ClipboardList,
  Calculator,
  MessageSquare,
  Award
} from 'lucide-react';
import { useAdminEcoleAuth } from '../../hooks/admin-ecole/useAdminEcoleAuth';
import { clsx } from 'clsx';

interface AdminEcoleSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

interface NavigationItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  path?: string;
  badge?: string;
  children?: NavigationItem[];
}

const AdminEcoleSidebar: React.FC<AdminEcoleSidebarProps> = ({ 
  isOpen, 
  onClose, 
  isCollapsed = false, 
  onToggleCollapse 
}) => {
  const { user, logout } = useAdminEcoleAuth();
  const navigate = useNavigate();
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['academique', 'gestion', 'administration']));

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  const navigationSections: NavigationItem[] = [
    {
      id: 'dashboard',
      label: 'Tableau de Bord',
      icon: LayoutDashboard,
      path: '/admin-ecole/dashboard',
    },
    {
      id: 'academique',
      label: 'Académique',
      icon: GraduationCap,
      children: [
        {
          id: 'eleves',
          label: 'Élèves',
          icon: Users,
          path: '/admin-ecole/eleves',
          badge: '245',
        },
        {
          id: 'enseignants',
          label: 'Enseignants',
          icon: GraduationCap,
          path: '/admin-ecole/enseignants',
          badge: '18',
        },
        {
          id: 'classes',
          label: 'Classes',
          icon: School,
          path: '/admin-ecole/classes',
          badge: '12',
        },
        {
          id: 'cours',
          label: 'Cours',
          icon: BookOpen,
          path: '/admin-ecole/cours',
        },
      ],
    },
    {
      id: 'gestion',
      label: 'Gestion',
      icon: Calendar,
      children: [
        {
          id: 'emplois-temps',
          label: 'Emplois du Temps',
          icon: Calendar,
          path: '/admin-ecole/emplois-temps',
        },
        {
          id: 'evaluations',
          label: 'Évaluations',
          icon: ClipboardList,
          badge: '3',
          children: [
            {
              id: 'notes',
              label: 'Notes',
              icon: FileText,
              path: '/admin-ecole/evaluations/notes',
            },
            {
              id: 'bulletins',
              label: 'Bulletins',
              icon: Award,
              path: '/admin-ecole/evaluations/bulletins',
            },
            {
              id: 'periodes',
              label: 'Périodes Académiques',
              icon: Calendar,
              path: '/admin-ecole/evaluations/periodes',
            },
          ],
        },
        {
          id: 'presences',
          label: 'Présences',
          icon: UserCheck,
          path: '/admin-ecole/presences',
        },
      ],
    },
    {
      id: 'administration',
      label: 'Administration',
      icon: Settings,
      children: [
        {
          id: 'comptabilite',
          label: 'Comptabilité',
          icon: Calculator,
          path: '/admin-ecole/comptabilite',
        },
        {
          id: 'communications',
          label: 'Communications',
          icon: MessageSquare,
          path: '/admin-ecole/communications',
          badge: '5',
        },
        {
          id: 'rapports',
          label: 'Rapports',
          icon: FileText,
          path: '/admin-ecole/rapports',
        },
        {
          id: 'parametres',
          label: 'Paramètres',
          icon: Settings,
          path: '/admin-ecole/parametres',
        },
      ],
    },
  ];

  const renderNavigationItem = (item: NavigationItem, level: number = 0) => {
    const isExpanded = expandedSections.has(item.id);
    const hasChildren = item.children && item.children.length > 0;
    
    const itemClasses = clsx(
      'flex items-center w-full px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200',
      'hover:bg-blue-50 dark:hover:bg-slate-700',
      {
        'pl-6': level === 1,
        'justify-center': isCollapsed && level === 0,
      }
    );
    
    if (item.path) {
      return (
        <NavLink
          key={item.id}
          to={item.path}
          className={({ isActive }) => clsx(itemClasses, {
            'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300': isActive,
            'text-slate-600 dark:text-slate-300': !isActive,
          })}
          onClick={onClose}
        >
          <item.icon className={clsx('flex-shrink-0', {
            'w-6 h-6': level === 0,
            'w-5 h-5': level === 1,
            'mr-3': !isCollapsed || level === 1,
          })} />
          
          {(!isCollapsed || level === 1) && (
            <>
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300">
                  {item.badge}
                </span>
              )}
            </>
          )}
        </NavLink>
      );
    }

    return (
      <div key={item.id}>
        <button
          className={clsx(itemClasses, 'text-slate-600 dark:text-slate-300')}
          onClick={() => hasChildren && toggleSection(item.id)}
        >
          <item.icon className={clsx('flex-shrink-0', {
            'w-6 h-6': level === 0,
            'w-5 h-5': level === 1,
            'mr-3': !isCollapsed || level === 1,
          })} />
          
          {(!isCollapsed || level === 1) && (
            <>
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span className={clsx(
                  'px-2 py-1 text-xs font-semibold rounded-full mr-2',
                  'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300'
                )}>
                  {item.badge}
                </span>
              )}
              {hasChildren && (
                <span
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleSection(item.id);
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
        </button>
        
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
        <div className="flex h-full flex-col bg-white dark:bg-slate-800 py-6">
          <div className="flex items-center justify-between px-4">
            <div className="flex items-center">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                <School className="h-5 w-5 text-white" />
              </div>
              {!isCollapsed && (
                <div className="ml-3">
                  <h1 className="text-lg font-semibold text-gray-900 dark:text-white">EduEmpower</h1>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Admin École</p>
                </div>
              )}
            </div>
            
            {/* Toggle button for desktop */}
            {onToggleCollapse && (
              <button
                onClick={onToggleCollapse}
                className="hidden lg:flex p-1.5 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
              >
                {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            )}
            
            {/* Close button for mobile */}
            <button
              onClick={onClose}
              className="lg:hidden p-1.5 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="mt-6 flex-1 overflow-y-auto px-4 space-y-1 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-slate-600 scrollbar-track-transparent hover:scrollbar-thumb-gray-400 dark:hover:scrollbar-thumb-slate-500">
            {navigationSections.map(item => renderNavigationItem(item))}
          </nav>

          {/* User Footer */}
          <div className="mt-auto px-4 py-4 border-t border-gray-200 dark:border-slate-700">
            <div className={clsx(
              'flex items-center transition-all duration-200',
              isCollapsed ? 'justify-center' : 'space-x-3'
            )}>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white font-medium text-sm">
                {user?.email?.charAt(0).toUpperCase() || 'A'}
              </div>
              {!isCollapsed && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                    Admin École
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                    {user?.email || 'admin@ecole.com'}
                  </p>
                </div>
              )}
              <button
                onClick={async () => {
                  try {
                    await logout();
                    navigate('/login');
                  } catch (error) {
                    console.error('Logout error:', error);
                    navigate('/login');
                  }
                }}
                className={clsx(
                  'flex items-center justify-center rounded-lg text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors',
                  'h-8 w-8'
                )}
                title="Se déconnecter"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminEcoleSidebar;
