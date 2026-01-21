import React, { useState } from 'react';
import { 
  Settings, 
  Save, 
  RefreshCw, 
  Globe, 
  Mail, 
  Shield, 
  Database,
  Bell,
  Eye,
  EyeOff
} from 'lucide-react';
import {
  SuperAdminCard,
  SuperAdminButton,
  SuperAdminBadge
} from '../../components/ui/superadmin';

interface ConfigSection {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  settings: ConfigSetting[];
}

interface ConfigSetting {
  key: string;
  label: string;
  type: 'text' | 'number' | 'boolean' | 'select' | 'password';
  value: string | number | boolean;
  description?: string;
  options?: { value: string; label: string }[];
  required?: boolean;
}

const GlobalConfiguration: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({});
  const [unsavedChanges, setUnsavedChanges] = useState(false);

  const [configSections, setConfigSections] = useState<ConfigSection[]>([
    {
      id: 'general',
      title: 'Paramètres Généraux',
      description: 'Configuration de base de la plateforme',
      icon: <Globe className="w-5 h-5" />,
      settings: [
        {
          key: 'app_name',
          label: 'Nom de l\'application',
          type: 'text',
          value: 'EduEmpower',
          description: 'Nom affiché dans l\'interface utilisateur',
          required: true
        },
        {
          key: 'app_url',
          label: 'URL de l\'application',
          type: 'text',
          value: 'https://eduempower.com',
          description: 'URL principale de l\'application',
          required: true
        },
        {
          key: 'maintenance_mode',
          label: 'Mode maintenance',
          type: 'boolean',
          value: false,
          description: 'Active le mode maintenance pour tous les utilisateurs'
        },
        {
          key: 'default_language',
          label: 'Langue par défaut',
          type: 'select',
          value: 'fr',
          options: [
            { value: 'fr', label: 'Français' },
            { value: 'en', label: 'English' },
            { value: 'es', label: 'Español' }
          ],
          required: true
        }
      ]
    },
    {
      id: 'email',
      title: 'Configuration Email',
      description: 'Paramètres SMTP et notifications',
      icon: <Mail className="w-5 h-5" />,
      settings: [
        {
          key: 'smtp_host',
          label: 'Serveur SMTP',
          type: 'text',
          value: 'smtp.gmail.com',
          required: true
        },
        {
          key: 'smtp_port',
          label: 'Port SMTP',
          type: 'number',
          value: 587,
          required: true
        },
        {
          key: 'smtp_username',
          label: 'Nom d\'utilisateur SMTP',
          type: 'text',
          value: 'noreply@eduempower.com',
          required: true
        },
        {
          key: 'smtp_password',
          label: 'Mot de passe SMTP',
          type: 'password',
          value: '••••••••••••',
          required: true
        },
        {
          key: 'email_from_name',
          label: 'Nom de l\'expéditeur',
          type: 'text',
          value: 'EduEmpower Platform',
          required: true
        }
      ]
    },
    {
      id: 'security',
      title: 'Sécurité',
      description: 'Paramètres de sécurité et authentification',
      icon: <Shield className="w-5 h-5" />,
      settings: [
        {
          key: 'session_timeout',
          label: 'Timeout de session (minutes)',
          type: 'number',
          value: 120,
          description: 'Durée d\'inactivité avant déconnexion automatique'
        },
        {
          key: 'password_min_length',
          label: 'Longueur minimale du mot de passe',
          type: 'number',
          value: 8,
          required: true
        },
        {
          key: 'require_2fa',
          label: 'Authentification à deux facteurs obligatoire',
          type: 'boolean',
          value: false,
          description: 'Force l\'activation de 2FA pour tous les utilisateurs'
        },
        {
          key: 'max_login_attempts',
          label: 'Tentatives de connexion max',
          type: 'number',
          value: 5,
          description: 'Nombre max de tentatives avant blocage du compte'
        }
      ]
    },
    {
      id: 'database',
      title: 'Base de Données',
      description: 'Configuration et maintenance de la base de données',
      icon: <Database className="w-5 h-5" />,
      settings: [
        {
          key: 'backup_frequency',
          label: 'Fréquence de sauvegarde',
          type: 'select',
          value: 'daily',
          options: [
            { value: 'hourly', label: 'Toutes les heures' },
            { value: 'daily', label: 'Quotidienne' },
            { value: 'weekly', label: 'Hebdomadaire' }
          ],
          required: true
        },
        {
          key: 'backup_retention_days',
          label: 'Rétention des sauvegardes (jours)',
          type: 'number',
          value: 30,
          description: 'Nombre de jours de conservation des sauvegardes'
        },
        {
          key: 'enable_query_logging',
          label: 'Activer le logging des requêtes',
          type: 'boolean',
          value: false,
          description: 'Log toutes les requêtes SQL (impact sur les performances)'
        }
      ]
    }
  ]);

  const handleSettingChange = (sectionId: string, settingKey: string, value: string | number | boolean) => {
    setConfigSections(prev => prev.map(section => {
      if (section.id === sectionId) {
        return {
          ...section,
          settings: section.settings.map(setting => 
            setting.key === settingKey ? { ...setting, value } : setting
          )
        };
      }
      return section;
    }));
    setUnsavedChanges(true);
  };

  const togglePasswordVisibility = (key: string) => {
    setShowPasswords(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      // Simulation d'une sauvegarde
      await new Promise(resolve => setTimeout(resolve, 1500));
      setUnsavedChanges(false);
      // Ici on appellerait l'API pour sauvegarder
      console.log('Configuration sauvegardée:', configSections);
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    // Reset vers les valeurs par défaut
    window.location.reload();
  };

  const renderSetting = (section: ConfigSection, setting: ConfigSetting) => {
    const settingId = `${section.id}_${setting.key}`;
    
    switch (setting.type) {
      case 'boolean':
        return (
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                {setting.label}
                {setting.required && <span className="text-red-500 ml-1">*</span>}
              </label>
              {setting.description && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {setting.description}
                </p>
              )}
            </div>
            <label className="relative inline-flex items-center cursor-pointer ml-4">
              <input
                type="checkbox"
                checked={setting.value as boolean}
                onChange={(e) => handleSettingChange(section.id, setting.key, e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>
        );

      case 'select':
        return (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {setting.label}
              {setting.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <select
              value={setting.value as string | number}
              onChange={(e) => handleSettingChange(section.id, setting.key, e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            >
              {setting.options?.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {setting.description && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {setting.description}
              </p>
            )}
          </div>
        );

      case 'password':
        return (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {setting.label}
              {setting.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <div className="relative">
              <input
                type={showPasswords[settingId] ? 'text' : 'password'}
                value={setting.value as string | number}
                onChange={(e) => handleSettingChange(section.id, setting.key, e.target.value)}
                className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
              <button
                type="button"
                onClick={() => togglePasswordVisibility(settingId)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
              >
                {showPasswords[settingId] ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            {setting.description && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {setting.description}
              </p>
            )}
          </div>
        );

      default:
        return (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {setting.label}
              {setting.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <input
              type={setting.type}
              value={setting.value as string | number}
              onChange={(e) => handleSettingChange(section.id, setting.key, 
                setting.type === 'number' ? Number(e.target.value) : e.target.value
              )}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
            {setting.description && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {setting.description}
              </p>
            )}
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
            <Settings className="w-8 h-8 mr-3 text-blue-600" />
            Configuration Globale
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">
            Gérez les paramètres globaux de la plateforme EduEmpower
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          {unsavedChanges && (
            <SuperAdminBadge variant="warning">
              Modifications non sauvegardées
            </SuperAdminBadge>
          )}
          
          <SuperAdminButton
            variant="outline"
            onClick={handleReset}
            disabled={loading}
          >
            <RefreshCw className="w-5 h-5 mr-2" />
            Réinitialiser
          </SuperAdminButton>
          
          <SuperAdminButton
            onClick={handleSave}
            loading={loading}
            disabled={!unsavedChanges}
          >
            <Save className="w-5 h-5 mr-2" />
            Sauvegarder
          </SuperAdminButton>
        </div>
      </div>

      {/* Configuration Sections */}
      <div className="grid gap-6">
        {configSections.map((section) => (
          <SuperAdminCard key={section.id}>
            <div className="p-6">
              <div className="flex items-center mb-4">
                <div className="flex items-center justify-center w-10 h-10 bg-blue-100 dark:bg-blue-900/50 rounded-lg mr-4">
                  {section.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {section.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {section.description}
                  </p>
                </div>
              </div>
              
              <div className="grid gap-6 md:grid-cols-2">
                {section.settings.map((setting) => (
                  <div key={setting.key}>
                    {renderSetting(section, setting)}
                  </div>
                ))}
              </div>
            </div>
          </SuperAdminCard>
        ))}
      </div>

      {/* Info Footer */}
      <SuperAdminCard>
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20">
          <div className="flex items-start">
            <Bell className="w-6 h-6 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
            <div className="text-sm">
              <p className="text-blue-800 dark:text-blue-200 font-medium">
                Important
              </p>
              <p className="text-blue-700 dark:text-blue-300 mt-1">
                Les modifications de configuration peuvent affecter le fonctionnement de la plateforme. 
                Assurez-vous de tester les changements dans un environnement de développement avant de les appliquer en production.
              </p>
            </div>
          </div>
        </div>
      </SuperAdminCard>
    </div>
  );
};

export default GlobalConfiguration;
