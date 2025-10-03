import React from 'react';
import { NavLink } from 'react-router-dom';
import { ChevronRight, ChevronDown } from 'lucide-react';
import { clsx } from 'clsx';
import { useAuth } from '../../contexts/AuthContext';
import { navigationConfig, superAdminNavigationConfig } from '../../config/navigation';
import { filterNavigationByRole } from '../../types/navigation';
import { UserRole } from '../../types/auth';
import { getRoleLabel } from '../../utils/roleHelpers';

interface NavigationMenuProps {
  isCollapsed?: boolean;
  onItemClick?: () => void;
}

const NavigationMenu: React.FC<NavigationMenuProps> = ({ 
  isCollapsed = false, 
  onItemClick 
}) => {
  const { user } = useAuth();
  const [expandedSections, setExpandedSections] = React.useState<Set<string>>(
    new Set(['main', 'academic', 'superadmin'])
  );

  if (!user) return null;

  // Utiliser la navigation spéciale pour SUPERADMIN
  const currentNavigationConfig = user.role === UserRole.SUPERADMIN 
    ? superAdminNavigationConfig 
    : navigationConfig;
    
  const filteredSections = filterNavigationByRole(currentNavigationConfig, user.role).sections;

  const toggleSection = (sectionId: string) => {
    if (isCollapsed) return;
    
    setExpandedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(sectionId)) {
        newSet.delete(sectionId);
      } else {
        newSet.add(sectionId);
      }
      return newSet;
    });
  };

  return (
    <nav className="flex-1 space-y-1 px-2 py-2">
      {/* User Role Badge */}
      <div className={clsx(
        "mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl border border-blue-200/50 dark:border-blue-700/50 shadow-sm",
        isCollapsed && "p-3"
      )}>
        {!isCollapsed ? (
          <div>
            <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Rôle actuel
            </p>
            <p className="text-sm font-bold text-blue-900 dark:text-blue-100 mt-1">
              {getRoleLabel(user.role)}
            </p>
          </div>
        ) : (
          <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-sm">
            <span className="text-xs font-bold text-white">
              {String(user.role || '').charAt(0)}
            </span>
          </div>
        )}
      </div>

      {/* Navigation Sections */}
      {filteredSections.map((section) => (
        <div key={section.id} className="space-y-1">
          {/* Section Header */}
          {!isCollapsed && section.items.length > 0 && (
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full flex items-center justify-between px-4 py-3 text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider hover:text-gray-700 dark:hover:text-slate-300 transition-colors rounded-xl hover:bg-gray-100/50 dark:hover:bg-slate-700/50"
            >
              <span>{section.label}</span>
              {expandedSections.has(section.id) ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          )}

          {/* Navigation Items */}
          {(isCollapsed || expandedSections.has(section.id)) && (
            <div className={clsx("space-y-1", !isCollapsed && "ml-1")}>
              {section.items.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.path}
                  onClick={onItemClick}
                  className={({ isActive }) =>
                    clsx(
                      "group flex items-center px-4 py-3 text-sm font-semibold rounded-2xl transition-all duration-200 border border-transparent",
                      isActive
                        ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25 border-blue-400"
                        : "text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700 hover:text-gray-900 dark:hover:text-slate-100 hover:shadow-sm",
                      isCollapsed && "justify-center px-3"
                    )
                  }
                  title={isCollapsed ? item.label : undefined}
                >
                  <item.icon
                    className={clsx(
                      "flex-shrink-0 transition-colors",
                      isCollapsed ? "w-6 h-6" : "w-6 h-6 mr-3"
                    )}
                  />
                  {!isCollapsed && (
                    <>
                      <span className="flex-1">{item.label}</span>
                      {item.badge && (
                        <span className="ml-2 px-2.5 py-1 text-xs font-bold bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-300 rounded-full shadow-sm">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  );
};

export default NavigationMenu;
