import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  Save, 
  RefreshCw,
  Globe,
  Shield,
  Bell,
  Mail,
  Database,
  Server,
  Key,
  Users,
  Clock,
  Palette,
  Languages,
  AlertCircle
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminInput,
  SuperAdminAlert
} from '../../components/ui/superadmin';

interface GlobalConfig {
  general: {
    siteName: string;
    siteDescription: string;
    defaultLanguage: string;
    timezone: string;
    maintenanceMode: boolean;
  };
  security: {
    sessionTimeout: number;
    maxLoginAttempts: number;
    passwordMinLength: number;
    requireTwoFactor: boolean;
    allowRegistration: boolean;
  };
  notifications: {
    emailEnabled: boolean;
    smsEnabled: boolean;
    pushEnabled: boolean;
    adminEmail: string;
  };
  system: {
    backupFrequency: string;
    logRetention: number;
    maxFileSize: number;
    allowedFileTypes: string[];
  };
}

const GlobalSettings: React.FC = () => {
  const [config, setConfig] = useState<GlobalConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    fetchConfig();
  }, []);

  const fetchConfig = async () => {
    setLoading(true);
    
    // Mock configuration data
    const mockConfig: GlobalConfig = {
      general: {
        siteName: 'EduEmpower SUPERADMIN',
        siteDescription: 'Plateforme de gestion éducative pour la RDC',
        defaultLanguage: 'fr',
        timezone: 'Africa/Kinshasa',
        maintenanceMode: false
      },
      security: {
        sessionTimeout: 30,
        maxLoginAttempts: 5,
        passwordMinLength: 8,
        requireTwoFactor: false,
        allowRegistration: true
      },
      notifications: {
        emailEnabled: true,
        smsEnabled: false,
        pushEnabled: true,
        adminEmail: 'admin@eduempower.cd'
      },
      system: {
        backupFrequency: 'daily',
        logRetention: 90,
        maxFileSize: 10,
        allowedFileTypes: ['pdf', 'doc', 'docx', 'jpg', 'png']
      }
    };

    await new Promise(resolve => setTimeout(resolve, 1000));
    setConfig(mockConfig);
    setLoading(false);
  };

  const handleSave = async () => {
    setSaving(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setSaving(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const updateConfig = (section: keyof GlobalConfig, field: string, value: any) => {
    if (!config) return;
    
    setConfig({
      ...config,
      [section]: {
        ...config[section],
        [field]: value
      }
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement de la configuration...</p>
        </div>
      </div>
    );
  }

  if (!config) return null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
            <Settings className="w-8 h-8 mr-3 text-blue-600" />
            Configuration Globale
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Paramètres généraux du système EduEmpower
          </p>
        </div>
        <SuperAdminButton
          icon={Save}
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? 'Sauvegarde...' : 'Sauvegarder'}
        </SuperAdminButton>
      </div>

      {showSuccess && (
        <SuperAdminAlert variant="success">
          Configuration sauvegardée avec succès !
        </SuperAdminAlert>
      )}

      {/* Configuration générale */}
      <SuperAdminCard>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
            <Globe className="w-5 h-5 mr-2 text-blue-600" />
            Paramètres Généraux
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Nom du site
              </label>
              <SuperAdminInput
                type="text"
                value={config.general.siteName}
                onChange={(e) => updateConfig('general', 'siteName', e.target.value)}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Langue par défaut
              </label>
              <select
                value={config.general.defaultLanguage}
                onChange={(e) => updateConfig('general', 'defaultLanguage', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="fr">Français</option>
                <option value="en">English</option>
                <option value="sw">Kiswahili</option>
                <option value="ln">Lingala</option>
              </select>
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Description du site
              </label>
              <textarea
                value={config.general.siteDescription}
                onChange={(e) => updateConfig('general', 'siteDescription', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Fuseau horaire
              </label>
              <select
                value={config.general.timezone}
                onChange={(e) => updateConfig('general', 'timezone', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="Africa/Kinshasa">Africa/Kinshasa (WAT)</option>
                <option value="Africa/Lubumbashi">Africa/Lubumbashi (CAT)</option>
              </select>
            </div>
            
            <div className="flex items-center">
              <input
                type="checkbox"
                id="maintenanceMode"
                checked={config.general.maintenanceMode}
                onChange={(e) => updateConfig('general', 'maintenanceMode', e.target.checked)}
                className="mr-3"
              />
              <label htmlFor="maintenanceMode" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Mode maintenance
              </label>
            </div>
          </div>
        </div>
      </SuperAdminCard>

      {/* Configuration sécurité */}
      <SuperAdminCard>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
            <Shield className="w-5 h-5 mr-2 text-green-600" />
            Sécurité
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Timeout de session (minutes)
              </label>
              <SuperAdminInput
                type="number"
                value={config.security.sessionTimeout}
                onChange={(e) => updateConfig('security', 'sessionTimeout', parseInt(e.target.value))}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Tentatives de connexion max
              </label>
              <SuperAdminInput
                type="number"
                value={config.security.maxLoginAttempts}
                onChange={(e) => updateConfig('security', 'maxLoginAttempts', parseInt(e.target.value))}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Longueur minimale du mot de passe
              </label>
              <SuperAdminInput
                type="number"
                value={config.security.passwordMinLength}
                onChange={(e) => updateConfig('security', 'passwordMinLength', parseInt(e.target.value))}
              />
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="requireTwoFactor"
                  checked={config.security.requireTwoFactor}
                  onChange={(e) => updateConfig('security', 'requireTwoFactor', e.target.checked)}
                  className="mr-3"
                />
                <label htmlFor="requireTwoFactor" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Authentification à deux facteurs obligatoire
                </label>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="allowRegistration"
                  checked={config.security.allowRegistration}
                  onChange={(e) => updateConfig('security', 'allowRegistration', e.target.checked)}
                  className="mr-3"
                />
                <label htmlFor="allowRegistration" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Autoriser l'inscription publique
                </label>
              </div>
            </div>
          </div>
        </div>
      </SuperAdminCard>

      {/* Configuration notifications */}
      <SuperAdminCard>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
            <Bell className="w-5 h-5 mr-2 text-yellow-600" />
            Notifications
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email administrateur
              </label>
              <SuperAdminInput
                type="email"
                value={config.notifications.adminEmail}
                onChange={(e) => updateConfig('notifications', 'adminEmail', e.target.value)}
              />
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="emailEnabled"
                  checked={config.notifications.emailEnabled}
                  onChange={(e) => updateConfig('notifications', 'emailEnabled', e.target.checked)}
                  className="mr-3"
                />
                <label htmlFor="emailEnabled" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Notifications par email
                </label>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="smsEnabled"
                  checked={config.notifications.smsEnabled}
                  onChange={(e) => updateConfig('notifications', 'smsEnabled', e.target.checked)}
                  className="mr-3"
                />
                <label htmlFor="smsEnabled" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Notifications par SMS
                </label>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="pushEnabled"
                  checked={config.notifications.pushEnabled}
                  onChange={(e) => updateConfig('notifications', 'pushEnabled', e.target.checked)}
                  className="mr-3"
                />
                <label htmlFor="pushEnabled" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Notifications push
                </label>
              </div>
            </div>
          </div>
        </div>
      </SuperAdminCard>

      {/* Configuration système */}
      <SuperAdminCard>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
            <Server className="w-5 h-5 mr-2 text-purple-600" />
            Système
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Fréquence de sauvegarde
              </label>
              <select
                value={config.system.backupFrequency}
                onChange={(e) => updateConfig('system', 'backupFrequency', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="hourly">Toutes les heures</option>
                <option value="daily">Quotidienne</option>
                <option value="weekly">Hebdomadaire</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Rétention des logs (jours)
              </label>
              <SuperAdminInput
                type="number"
                value={config.system.logRetention}
                onChange={(e) => updateConfig('system', 'logRetention', parseInt(e.target.value))}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Taille max fichier (MB)
              </label>
              <SuperAdminInput
                type="number"
                value={config.system.maxFileSize}
                onChange={(e) => updateConfig('system', 'maxFileSize', parseInt(e.target.value))}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Types de fichiers autorisés
              </label>
              <SuperAdminInput
                type="text"
                value={config.system.allowedFileTypes.join(', ')}
                onChange={(e) => updateConfig('system', 'allowedFileTypes', e.target.value.split(', '))}
                placeholder="pdf, doc, jpg, png..."
              />
            </div>
          </div>
        </div>
      </SuperAdminCard>
    </div>
  );
};

export default GlobalSettings;
