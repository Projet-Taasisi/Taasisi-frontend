import React, { useState } from 'react';
import { Bell, Search, User, Menu, ChevronDown } from 'lucide-react';
import { RoleSwitcher } from '../ui/RoleSwitcher';
import { useAuth } from '../../contexts/AuthContext';

interface AdminEcoleHeaderProps {
  onMenuClick?: () => void;
}

const AdminEcoleHeader: React.FC<AdminEcoleHeaderProps> = ({ onMenuClick }) => {
  const { user } = useAuth();
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // Mock notifications pour ADMIN_ECOLE
  const notifications = [
    {
      id: '1',
      title: 'Nouveau paiement reçu',
      message: 'Paiement de 50,000 CDF reçu pour l\'élève Jean Mukendi',
      time: 'Il y a 5 min',
      type: 'success'
    },
    {
      id: '2',
      title: 'Absence non justifiée',
      message: '3 élèves absents sans justification aujourd\'hui',
      time: 'Il y a 1h',
      type: 'warning'
    },
    {
      id: '3',
      title: 'Bulletin à valider',
      message: '12 bulletins en attente de validation pour la 6ème A',
      time: 'Il y a 2h',
      type: 'info'
    }
  ];

  return (
    <div className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8">
      {/* Mobile menu button */}
      <button
        type="button"
        className="-m-2.5 p-2.5 text-gray-600 dark:text-gray-400 lg:hidden hover:text-gray-900 dark:hover:text-white transition-colors"
        onClick={onMenuClick}
      >
        <span className="sr-only">Ouvrir la sidebar</span>
        <Menu className="h-6 w-6" aria-hidden="true" />
      </button>

      {/* Separator */}
      <div className="h-6 w-px bg-gray-200 dark:bg-slate-700 lg:hidden" aria-hidden="true" />

      <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
        {/* Search */}
        <form className="relative flex flex-1" action="#" method="GET">
          <label htmlFor="search-field" className="sr-only">
            Rechercher
          </label>
          <Search
            className="pointer-events-none absolute inset-y-0 left-0 h-full w-5 text-gray-500 dark:text-gray-400"
            aria-hidden="true"
          />
          <input
            id="search-field"
            className="block h-full w-full border-0 py-0 pl-8 pr-0 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 bg-transparent focus:ring-0 sm:text-sm"
            placeholder="Rechercher élèves, enseignants, classes..."
            type="search"
            name="search"
          />
        </form>

        <div className="flex items-center gap-x-4 lg:gap-x-6">
          {/* Role Switcher */}
          <RoleSwitcher />
          
          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              className="-m-2.5 p-2.5 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 relative transition-colors"
              onClick={() => setNotificationOpen(!notificationOpen)}
            >
              <span className="sr-only">Voir les notifications</span>
              <Bell className="h-6 w-6" aria-hidden="true" />
              {notifications.length > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {notifications.length}
                </span>
              )}
            </button>

            {/* Notifications dropdown */}
            {notificationOpen && (
              <div className="absolute right-0 z-10 mt-2 w-80 origin-top-right rounded-md bg-white dark:bg-slate-800 py-1 shadow-lg ring-1 ring-gray-200 dark:ring-slate-700 focus:outline-none">
                <div className="px-4 py-2 border-b border-gray-200 dark:border-slate-700">
                  <h3 className="text-sm font-medium text-gray-900 dark:text-white">Notifications</h3>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {notifications.map((notification) => (
                    <div key={notification.id} className="px-4 py-3 hover:bg-gray-50 dark:hover:bg-slate-700 border-b border-gray-100 dark:border-slate-600 last:border-b-0 transition-colors">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{notification.title}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{notification.message}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">{notification.time}</p>
                        </div>
                        <div className={`w-2 h-2 rounded-full mt-1 ${
                          notification.type === 'success' ? 'bg-green-500' :
                          notification.type === 'warning' ? 'bg-yellow-500' :
                          'bg-blue-500'
                        }`} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2 border-t border-gray-200 dark:border-slate-700">
                  <button className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors">
                    Voir toutes les notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Separator */}
          <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200 dark:lg:bg-slate-700" aria-hidden="true" />

          {/* Profile dropdown */}
          <div className="relative">
            <button
              type="button"
              className="-m-1.5 flex items-center p-1.5 hover:bg-gray-50 dark:hover:bg-slate-700 rounded-lg transition-colors"
              onClick={() => setProfileOpen(!profileOpen)}
            >
              <span className="sr-only">Ouvrir le menu utilisateur</span>
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <User className="h-5 w-5 text-white" />
              </div>
              <span className="hidden lg:flex lg:items-center">
                <span className="ml-4 text-sm font-semibold leading-6 text-gray-900 dark:text-white" aria-hidden="true">
                  {user?.email || 'admin@ecole.com'}
                </span>
                <ChevronDown className="ml-2 h-5 w-5 text-gray-500 dark:text-gray-400" aria-hidden="true" />
              </span>
            </button>

            {/* Profile dropdown menu */}
            {profileOpen && (
              <div className="absolute right-0 z-10 mt-2.5 w-56 origin-top-right rounded-md bg-white dark:bg-slate-800 py-2 shadow-lg ring-1 ring-gray-200 dark:ring-slate-700 focus:outline-none">
                <div className="px-3 py-2 border-b border-gray-200 dark:border-slate-700">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">Admin École</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{user?.email || 'admin@ecole.com'}</p>
                  <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">Complexe Scolaire La Réussite</p>
                </div>
                <a
                  href="#"
                  className="block px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Mon Profil
                </a>
                <a
                  href="#"
                  className="block px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Paramètres École
                </a>
                <a
                  href="#"
                  className="block px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Support
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Click outside to close dropdowns */}
      {(notificationOpen || profileOpen) && (
        <div
          className="fixed inset-0 z-0"
          onClick={() => {
            setNotificationOpen(false);
            setProfileOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default AdminEcoleHeader;
