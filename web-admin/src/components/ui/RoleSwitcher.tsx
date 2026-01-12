import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronDown, Crown, School } from 'lucide-react';

export const RoleSwitcher: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const roles = [
    {
      id: 'superadmin',
      name: 'SuperAdmin',
      icon: Crown,
      path: '/superadmin/dashboard/global',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 hover:bg-purple-100',
      description: 'Administration système complète'
    },
    {
      id: 'admin-ecole',
      name: 'Admin École',
      icon: School,
      path: '/admin-ecole/dashboard',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50 hover:bg-emerald-100',
      description: 'Gestion de l\'école'
    }
  ];

  const getCurrentRole = () => {
    if (location.pathname.startsWith('/superadmin')) {
      return roles.find(r => r.id === 'superadmin');
    }
    if (location.pathname.startsWith('/admin-ecole')) {
      return roles.find(r => r.id === 'admin-ecole');
    }
    return roles[0]; // Default to SuperAdmin
  };

  const currentRole = getCurrentRole();

  const handleRoleSwitch = (role: typeof roles[0]) => {
    setIsOpen(false);
    navigate(role.path);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 transition-colors"
      >
        {currentRole && (
          <>
            <currentRole.icon className={`h-5 w-5 ${currentRole.color}`} />
            <span className="font-medium text-gray-900">{currentRole.name}</span>
          </>
        )}
        <ChevronDown className={`h-4 w-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown */}
          <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-20">
            <div className="p-2">
              <div className="text-xs font-medium text-gray-500 uppercase tracking-wide px-3 py-2">
                Changer de rôle
              </div>
              {roles.map((role) => {
                const Icon = role.icon;
                const isActive = currentRole?.id === role.id;
                
                return (
                  <button
                    key={role.id}
                    onClick={() => handleRoleSwitch(role)}
                    className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-left transition-colors ${
                      isActive 
                        ? `${role.bgColor} ${role.color}` 
                        : 'hover:bg-gray-50 text-gray-700'
                    }`}
                    disabled={isActive}
                  >
                    <Icon className={`h-5 w-5 ${isActive ? role.color : 'text-gray-400'}`} />
                    <div className="flex-1">
                      <div className="font-medium">{role.name}</div>
                      <div className="text-xs text-gray-500">{role.description}</div>
                    </div>
                    {isActive && (
                      <div className="w-2 h-2 bg-current rounded-full"></div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};


