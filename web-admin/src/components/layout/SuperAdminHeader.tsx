import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Bell, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  X,
  Crown,
  ChevronDown,
  User,
  Shield,
  Settings,
  LogOut,
  Menu,
  Globe,
  Activity
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { RoleSwitcher } from '../ui/RoleSwitcher';
import { clsx } from 'clsx';
import { ThemeToggleButton } from '../ui/SuperAdmin';
import { ProfileModal } from '../modals/ProfileModal';
import { SecurityModal } from '../modals/SecurityModal';
import { PreferencesModal } from '../modals/PreferencesModal';


interface SuperAdminHeaderProps {
  onMenuClick?: () => void;
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
}

interface SystemNotification {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  schoolName?: string;
}

// Mock notifications pour démonstration
const mockNotifications: SystemNotification[] = [
  {
    id: '1',
    type: 'error',
    title: 'Service Indisponible',
    message: 'Le service de comptabilité de l\'École Primaire Kinshasa est temporairement indisponible',
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    read: false,
    schoolName: 'École Primaire Kinshasa'
  },
  {
    id: '2',
    type: 'warning',
    title: 'Utilisation Élevée',
    message: 'Le serveur de base de données atteint 85% d\'utilisation',
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
    read: false
  },
  {
    id: '3',
    type: 'success',
    title: 'Nouvelle École Ajoutée',
    message: 'Institut Technique de Lubumbashi a été ajouté avec succès',
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    read: true,
    schoolName: 'Institut Technique de Lubumbashi'
  },
  {
    id: '4',
    type: 'info',
    title: 'Mise à Jour Planifiée',
    message: 'Maintenance système prévue demain à 02:00 UTC',
    timestamp: new Date(Date.now() - 60 * 60 * 1000),
    read: true
  }
];

const SuperAdminHeader: React.FC<SuperAdminHeaderProps> = ({ 
  onMenuClick,
  sidebarCollapsed, 
  onToggleSidebar 
}) => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  
  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    }
  };
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState(mockNotifications);
  
  // Modal states
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showSecurityModal, setShowSecurityModal] = useState(false);
  const [showPreferencesModal, setShowPreferencesModal] = useState(false);


  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const getNotificationIcon = (type: SystemNotification['type']) => {
    switch (type) {
      case 'error':
        return <AlertTriangle className="w-4 h-4 text-error" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-warning" />;
      case 'success':
        return <CheckCircle className="w-4 h-4 text-success" />;
      default:
        return <Activity className="w-4 h-4 text-info" />;
    }
  };

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (minutes < 1) return 'À l\'instant';
    if (minutes < 60) return `Il y a ${minutes}min`;
    if (hours < 24) return `Il y a ${hours}h`;
    return timestamp.toLocaleDateString('fr-FR');
  };

  return (
    <header className="bg-surface shadow-sm border-b border-border">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          {/* Menu Toggle Button */}
          <button 
            onClick={onMenuClick || onToggleSidebar}
            className="lg:hidden p-2 rounded-lg text-text-secondary hover:bg-surface-variant transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Breadcrumb & Title */}
          <div className={clsx("hidden md:block", sidebarCollapsed && "ml-4")}>
            <div className="flex items-center space-x-2 text-sm text-text-muted">
              <Globe className="w-4 h-4" />
              <span>Contrôle Global</span>
              <span>•</span>
              <span className="text-text font-medium">
                Interface SUPERADMIN
              </span>
            </div>
          </div>
        </div>

        {/* Center Section - Search */}
        <div className="flex-1 max-w-md mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Rechercher écoles, admins, logs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-surface-variant text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Role Switcher */}
          <RoleSwitcher />
          
          {/* Theme Toggle */}
          <ThemeToggleButton variant="compact" />

          {/* System Status */}
          <div className="hidden lg:flex items-center space-x-2 px-3 py-1 bg-success-50 rounded-full">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-success-700">
              Système Opérationnel
            </span>
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-lg hover:bg-surface-variant transition-colors"
            >
              <Bell className="w-6 h-6 text-text-secondary" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-error text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-96 bg-surface rounded-lg shadow-xl border border-border z-50">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-text">
                      Notifications Système
                    </h3>
                    <div className="flex items-center space-x-2">
                      {unreadCount > 0 && (
                        <button
                          onClick={markAllAsRead}
                          className="text-sm text-primary hover:underline"
                        >
                          Tout marquer lu
                        </button>
                      )}
                      <button
                        onClick={() => setShowNotifications(false)}
                        className="p-1 hover:bg-surface-variant rounded"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="max-h-96 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-8 text-center text-text-muted">
                      <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p>Aucune notification</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-border">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={clsx(
                            'p-4 hover:bg-surface-variant cursor-pointer transition-colors',
                            !notification.read && 'bg-primary-50'
                          )}
                          onClick={() => markAsRead(notification.id)}
                        >
                          <div className="flex items-start space-x-3">
                            <div className="flex-shrink-0 mt-1">
                              {getNotificationIcon(notification.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-text">
                                  {notification.title}
                                </p>
                                {!notification.read && (
                                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                                )}
                              </div>
                              <p className="text-sm text-text-secondary mt-1">
                                {notification.message}
                              </p>
                              <div className="flex items-center justify-between mt-2">
                                <div className="flex items-center space-x-1 text-xs text-text-muted">
                                  <Clock className="w-3 h-3" />
                                  <span>{formatTimestamp(notification.timestamp)}</span>
                                </div>
                                {notification.schoolName && (
                                  <span className="text-xs bg-surface-variant text-text-secondary px-2 py-1 rounded">
                                    {notification.schoolName}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="p-3 border-t border-border">
                  <button className="w-full text-sm text-primary hover:underline">
                    Voir toutes les notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Profile */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center space-x-3 p-2 rounded-lg hover:bg-surface-variant transition-colors"
            >
              <div className="hidden md:block text-right">
                <p className="text-sm font-medium text-text">
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="text-xs text-text-muted">
                  Super Administrateur
                </p>
              </div>
              <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-full">
                <span className="text-sm font-semibold text-white">
                        {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                </span>
              </div>
              <ChevronDown className="w-4 h-4 text-text-muted" />
            </button>

            {/* Profile Dropdown Menu */}
            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-surface rounded-lg shadow-xl border border-border z-50">
                <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-12 h-12 bg-primary rounded-full">
                      <span className="text-base font-semibold text-white">
                              {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-text">
                        {user?.firstName} {user?.lastName}
                      </p>
                      <p className="text-sm text-text-muted">
                        {user?.email}
                      </p>
                      <div className="flex items-center space-x-1 mt-1">
                        <Crown className="w-3 h-3 text-accent" />
                        <span className="text-xs text-accent font-medium">
                          Super Admin
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="py-2">
                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      setShowProfileModal(true);
                    }}
                    className="w-full flex items-center space-x-3 px-4 py-2 text-left hover:bg-surface-variant transition-colors"
                  >
                    <User className="w-4 h-4 text-text-muted" />
                    <span className="text-sm text-text-secondary">Mon Profil</span>
                  </button>

                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      setShowSecurityModal(true);
                    }}
                    className="w-full flex items-center space-x-3 px-4 py-2 text-left hover:bg-surface-variant transition-colors"
                  >
                    <Shield className="w-4 h-4 text-text-muted" />
                    <span className="text-sm text-text-secondary">Sécurité</span>
                  </button>

                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      setShowPreferencesModal(true);
                    }}
                    className="w-full flex items-center space-x-3 px-4 py-2 text-left hover:bg-surface-variant transition-colors"
                  >
                    <Settings className="w-4 h-4 text-text-muted" />
                    <span className="text-sm text-text-secondary">Préférences</span>
                  </button>

                  <div className="border-t border-border my-2"></div>

                  <button
                    onClick={() => {
                      setShowProfileMenu(false);
                      handleLogout();
                    }}
                    className="w-full flex items-center space-x-3 px-4 py-2 text-left hover:bg-error-50 transition-colors text-error"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm">Se Déconnecter</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Modals */}
      <ProfileModal isOpen={showProfileModal} onClose={() => setShowProfileModal(false)} />
      <SecurityModal isOpen={showSecurityModal} onClose={() => setShowSecurityModal(false)} />
      <PreferencesModal isOpen={showPreferencesModal} onClose={() => setShowPreferencesModal(false)} />
    </header>
  );
};

export default SuperAdminHeader;
