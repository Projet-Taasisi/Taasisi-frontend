import React from 'react';
import { NavLink } from 'react-router-dom';
import { clsx } from 'clsx';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  UserCheck, 
  BarChart3, 
  Settings, 
  LogOut,
  MessageSquare,
  FileText
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

// Navigation items configuration
const navigationItems = [
  {
    name: 'Tableau de bord',
    href: '/dashboard',
    icon: LayoutDashboard,
    roles: ['ADMIN', 'TEACHER', 'STUDENT']
  },
  {
    name: 'Présences',
    href: '/attendance',
    icon: UserCheck,
    roles: ['ADMIN', 'TEACHER']
  },
  {
    name: 'Étudiants',
    href: '/students',
    icon: GraduationCap,
    roles: ['ADMIN', 'TEACHER']
  },
  {
    name: 'Utilisateurs',
    href: '/users',
    icon: Users,
    roles: ['ADMIN']
  },
  {
    name: 'Notes',
    href: '/grades',
    icon: FileText,
    roles: ['ADMIN', 'TEACHER']
  },
  {
    name: 'Rapports',
    href: '/reports',
    icon: BarChart3,
    roles: ['ADMIN', 'TEACHER']
  },
  {
    name: 'Communications',
    href: '/communications',
    icon: MessageSquare,
    roles: ['ADMIN', 'TEACHER']
  },
  {
    name: 'Paramètres',
    href: '/settings',
    icon: Settings,
    roles: ['ADMIN']
  }
];

// Mock user - will be replaced with real auth
const mockUser = {
  id: '1',
  nom: 'Admin',
  prenom: 'Système',
  email: 'admin@eduempower.com',
  roles: [{ nom: 'ADMIN' }]
};

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const user = mockUser; // Using mock user for now

  const handleLogout = () => {
    // Mock logout - will be replaced with real auth
    console.log('Logout clicked');
    onClose();
  };

  const userRole = user?.roles[0]?.nom || 'STUDENT';

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={clsx(
        'fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0',
        isOpen ? 'translate-x-0' : '-translate-x-full'
      )}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-center h-16 px-4 bg-gradient-to-r from-edu-primary-600 to-edu-secondary-600">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-edu-primary-600" />
              </div>
              <h1 className="text-xl font-bold text-white">EduEmpower</h1>
            </div>
          </div>

          {/* User info */}
          {user && (
            <div className="p-4 border-b border-edu-gray-100 bg-gradient-to-r from-edu-gray-50 to-white">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-edu-primary-500 to-edu-secondary-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {user.prenom[0]}{user.nom[0]}
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-edu-success rounded-full border-2 border-white"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-edu-gray-900 truncate">
                    {user.prenom} {user.nom}
                  </p>
                  <p className="text-xs text-edu-gray-500 truncate font-medium">
                    {user.roles[0]?.nom.replace('_', ' ')}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <nav className="flex-1 px-4 pb-4 space-y-2" role="navigation" aria-label="Navigation principale">
            {navigationItems
              .filter(item => !item.roles || item.roles.includes(userRole))
              .map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  className={({ isActive }) =>
                    clsx(
                      'group flex items-center px-4 py-3 text-sm font-medium rounded-edu-lg transition-all duration-200 relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-edu-primary-500 focus:ring-offset-2',
                      isActive
                        ? 'bg-gradient-to-r from-edu-primary-500 to-edu-secondary-500 text-white shadow-edu-glow transform scale-105'
                        : 'text-edu-gray-700 hover:bg-gradient-to-r hover:from-edu-primary-50 hover:to-edu-secondary-50 hover:text-edu-primary-700 hover:scale-102'
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <item.icon className="mr-3 h-5 w-5 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                      {item.name}
                      {isActive && <span className="sr-only">Page actuelle</span>}
                    </>
                  )}
                </NavLink>
              ))}
          </nav>

          {/* Footer */}
          <div className="flex-shrink-0 px-3 py-4 border-t border-edu-gray-100 bg-edu-gray-50/50">
            <button
              onClick={handleLogout}
              className="group flex items-center w-full px-3 py-2.5 text-sm font-medium text-edu-gray-600 rounded-edu-lg hover:bg-edu-error-50 hover:text-edu-error-600 transition-all duration-200 hover:shadow-edu-sm focus:outline-none focus:ring-2 focus:ring-edu-error-500 focus:ring-offset-2"
              aria-label="Se déconnecter"
            >
              <LogOut className="mr-3 h-5 w-5 text-edu-gray-400 group-hover:text-edu-error-500 transition-colors duration-200" aria-hidden="true" />
              <span>Déconnexion</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
