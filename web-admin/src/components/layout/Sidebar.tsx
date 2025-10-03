import React from 'react';
import clsx from 'clsx';
import { Menu, X } from 'lucide-react';
import NavigationMenu from '../navigation/NavigationMenu';
import { useAuth } from '../../contexts/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, 
  onClose, 
  isCollapsed = false, 
  onToggleCollapse 
}) => {
  const { user, logout } = useAuth();

  return (
    <div className={`fixed inset-y-0 left-0 z-50 w-80 bg-gray-50/98 dark:bg-slate-900/98 backdrop-blur-md shadow-2xl border-r-4 border-gray-300/70 dark:border-slate-600/70 transform transition-all duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
      isOpen ? 'translate-x-0' : '-translate-x-full'
    }`}>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Header */}
      <div className={clsx(
        "flex items-center justify-between p-6 border-b border-gray-200/50 dark:border-slate-700/50",
        isCollapsed && "justify-center px-4"
      )}>
        {!isCollapsed ? (
          <>
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-slate-100 tracking-tight">EduEmpower</h1>
                <p className="text-sm text-gray-500 dark:text-slate-400 font-medium">Gestion Scolaire</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {onToggleCollapse && (
                <button
                  onClick={onToggleCollapse}
                  className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors hidden lg:block"
                  title="Réduire la sidebar"
                >
                  <Menu className="w-4 h-4 text-gray-500 dark:text-slate-400" />
                </button>
              )}
              <button
                onClick={onClose}
                className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors lg:hidden"
                title="Fermer le menu"
              >
                <X className="w-4 h-4 text-gray-500 dark:text-slate-400" />
              </button>
            </div>
          </>
        ) : (
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-lg">E</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-slate-600">
        <NavigationMenu 
          isCollapsed={isCollapsed} 
          onItemClick={() => {
            // Close sidebar on mobile when item is clicked
            if (window.innerWidth < 1024) {
              onClose();
            }
          }} 
        />
      </nav>

      {/* User Profile & Logout */}
      <div className={clsx(
        "mt-auto p-3 border-t border-gray-200/50 dark:border-slate-700/50 bg-gray-50/50 dark:bg-slate-800/50",
        isCollapsed && "p-2"
      )}>
        {user && (
          <div className={clsx(
            "flex items-center space-x-2 mb-3 p-2 rounded-lg bg-white/60 dark:bg-slate-700/30",
            isCollapsed && "justify-center p-1.5"
          )}>
            {!isCollapsed ? (
              <>
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-medium text-xs">
                    {user.first_name?.[0]?.toUpperCase() || 'U'}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-900 dark:text-slate-100 truncate">
                    {user.first_name} {user.last_name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-slate-400 truncate">
                    {user.email}
                  </p>
                </div>
                <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
              </>
            ) : (
              <div className="w-6 h-6 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-medium text-xs">
                  {user.first_name?.[0]?.toUpperCase() || 'U'}
                </span>
              </div>
            )}
          </div>
        )}

        <button
          onClick={logout}
          className={clsx(
            "w-full px-3 py-2 text-xs font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-all duration-200",
            isCollapsed && "px-2 py-1.5"
          )}
          title={isCollapsed ? "Se déconnecter" : undefined}
        >
          {isCollapsed ? "↗" : "Se déconnecter"}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
