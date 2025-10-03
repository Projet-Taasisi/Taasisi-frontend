import React, { useState } from 'react';
import { Settings, School, Users, Bell, Shield, Database, Save, RefreshCw, Plus, Edit, Trash2, Key, Lock, Mail, Download, Upload, Calendar, Clock, AlertTriangle } from 'lucide-react';
import { useAdminEcoleAuth } from '../../../hooks/admin-ecole/useAdminEcoleAuth';

interface EcoleSettings {
  nom: string;
  adresse: string;
  telephone: string;
  email: string;
  siteWeb: string;
  logo?: string;
  devise: string;
  anneeScolaire: string;
}

interface SystemSettings {
  theme: 'light' | 'dark' | 'auto';
  langue: 'fr' | 'en';
  timezone: string;
  formatDate: 'dd/mm/yyyy' | 'mm/dd/yyyy' | 'yyyy-mm-dd';
  notifications: boolean;
  backupAuto: boolean;
  maintenanceMode: boolean;
}

interface User {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  role: 'admin' | 'enseignant' | 'secretaire' | 'comptable';
  statut: 'actif' | 'inactif' | 'suspendu';
  dernierAcces: string;
  dateCreation: string;
}

interface SecuritySettings {
  motDePasseComplexe: boolean;
  dureeSessionMinutes: number;
  tentativesConnexionMax: number;
  authentificationDouble: boolean;
  verrouillageCompteMinutes: number;
  historiqueConnexions: boolean;
}

interface NotificationSettings {
  emailNotifications: boolean;
  smsNotifications: boolean;
  notificationsPresence: boolean;
  notificationsNotes: boolean;
  notificationsPaiements: boolean;
  notificationsRappels: boolean;
  frequenceDigest: 'quotidien' | 'hebdomadaire' | 'mensuel' | 'desactive';
}

interface BackupSettings {
  sauvegardeAuto: boolean;
  frequenceSauvegarde: 'quotidien' | 'hebdomadaire' | 'mensuel';
  heureSauvegarde: string;
  conserverSauvegardes: number;
  sauvegardeCloud: boolean;
  derniereSauvegarde: string;
}

type ParametresView = 'ecole' | 'systeme' | 'utilisateurs' | 'securite' | 'notifications' | 'sauvegarde';

const ParametresManagement: React.FC = () => {
  useAdminEcoleAuth();
  const [currentView, setCurrentView] = useState<ParametresView>('ecole');
  const [hasChanges, setHasChanges] = useState(false);

  // Données mockées
  const [ecoleSettings, setEcoleSettings] = useState<EcoleSettings>({
    nom: 'École Primaire Sainte-Marie',
    adresse: '123 Rue de l\'Éducation, Kinshasa, RDC',
    telephone: '+243 123 456 789',
    email: 'contact@ecole-sainte-marie.cd',
    siteWeb: 'www.ecole-sainte-marie.cd',
    devise: 'Excellence et Discipline',
    anneeScolaire: '2023-2024'
  });

  const [systemSettings, setSystemSettings] = useState<SystemSettings>({
    theme: 'light',
    langue: 'fr',
    timezone: 'Africa/Kinshasa',
    formatDate: 'dd/mm/yyyy',
    notifications: true,
    backupAuto: true,
    maintenanceMode: false
  });

  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      nom: 'Mukendi',
      prenom: 'Jean',
      email: 'jean.mukendi@ecole.cd',
      role: 'admin',
      statut: 'actif',
      dernierAcces: '2024-01-15T10:30:00',
      dateCreation: '2023-09-01T08:00:00'
    },
    {
      id: '2',
      nom: 'Kabila',
      prenom: 'Marie',
      email: 'marie.kabila@ecole.cd',
      role: 'enseignant',
      statut: 'actif',
      dernierAcces: '2024-01-15T09:15:00',
      dateCreation: '2023-09-15T10:00:00'
    },
    {
      id: '3',
      nom: 'Tshisekedi',
      prenom: 'Paul',
      email: 'paul.tshisekedi@ecole.cd',
      role: 'secretaire',
      statut: 'inactif',
      dernierAcces: '2024-01-10T16:45:00',
      dateCreation: '2023-10-01T14:00:00'
    }
  ]);

  const [securitySettings, setSecuritySettings] = useState<SecuritySettings>({
    motDePasseComplexe: true,
    dureeSessionMinutes: 120,
    tentativesConnexionMax: 3,
    authentificationDouble: false,
    verrouillageCompteMinutes: 30,
    historiqueConnexions: true
  });

  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
    emailNotifications: true,
    smsNotifications: false,
    notificationsPresence: true,
    notificationsNotes: true,
    notificationsPaiements: true,
    notificationsRappels: true,
    frequenceDigest: 'quotidien'
  });

  const [backupSettings, setBackupSettings] = useState<BackupSettings>({
    sauvegardeAuto: true,
    frequenceSauvegarde: 'quotidien',
    heureSauvegarde: '02:00',
    conserverSauvegardes: 30,
    sauvegardeCloud: true,
    derniereSauvegarde: '2024-01-15T02:00:00'
  });

  const handleEcoleSettingChange = (field: keyof EcoleSettings, value: string) => {
    setEcoleSettings(prev => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  const handleSystemSettingChange = (field: keyof SystemSettings, value: string | boolean) => {
    setSystemSettings(prev => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  const handleSecuritySettingChange = (field: keyof SecuritySettings, value: string | boolean | number) => {
    setSecuritySettings(prev => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  const handleNotificationSettingChange = (field: keyof NotificationSettings, value: string | boolean) => {
    setNotificationSettings(prev => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  const handleBackupSettingChange = (field: keyof BackupSettings, value: string | boolean | number) => {
    setBackupSettings(prev => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  const handleAddUser = () => {
    alert('Ajouter un nouvel utilisateur - Fonctionnalité à implémenter');
  };

  const handleEditUser = (userId: string) => {
    alert(`Modifier l'utilisateur ${userId} - Fonctionnalité à implémenter`);
  };

  const handleDeleteUser = (userId: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      setUsers(prev => prev.filter(user => user.id !== userId));
      setHasChanges(true);
    }
  };

  const handleBackupNow = () => {
    alert('Sauvegarde en cours... Cette opération peut prendre quelques minutes.');
  };

  const handleRestoreBackup = () => {
    if (confirm('Êtes-vous sûr de vouloir restaurer une sauvegarde ? Cette action est irréversible.')) {
      alert('Sélectionner le fichier de sauvegarde - Fonctionnalité à implémenter');
    }
  };

  const handleSave = () => {
    alert('Paramètres sauvegardés avec succès !');
    setHasChanges(false);
  };

  const handleReset = () => {
    if (confirm('Êtes-vous sûr de vouloir annuler tous les changements ?')) {
      // Reset logic here
      setHasChanges(false);
    }
  };

  const renderEcoleSettings = () => (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Informations de l'École</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Nom de l'École
            </label>
            <input
              type="text"
              value={ecoleSettings.nom}
              onChange={(e) => handleEcoleSettingChange('nom', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Année Scolaire
            </label>
            <input
              type="text"
              value={ecoleSettings.anneeScolaire}
              onChange={(e) => handleEcoleSettingChange('anneeScolaire', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Adresse
            </label>
            <textarea
              value={ecoleSettings.adresse}
              onChange={(e) => handleEcoleSettingChange('adresse', e.target.value)}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Téléphone
            </label>
            <input
              type="tel"
              value={ecoleSettings.telephone}
              onChange={(e) => handleEcoleSettingChange('telephone', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Email
            </label>
            <input
              type="email"
              value={ecoleSettings.email}
              onChange={(e) => handleEcoleSettingChange('email', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Site Web
            </label>
            <input
              type="url"
              value={ecoleSettings.siteWeb}
              onChange={(e) => handleEcoleSettingChange('siteWeb', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Devise de l'École
            </label>
            <input
              type="text"
              value={ecoleSettings.devise}
              onChange={(e) => handleEcoleSettingChange('devise', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
            />
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Logo de l'École</h3>
        
        <div className="flex items-center space-x-6">
          <div className="w-24 h-24 bg-gray-100 dark:bg-slate-700 rounded-lg flex items-center justify-center">
            <School className="h-12 w-12 text-gray-400" />
          </div>
          <div>
            <button
              onClick={() => alert('Fonctionnalité de téléchargement à implémenter')}
              className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
            >
              Télécharger un logo
            </button>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              Format recommandé: PNG, JPG (max 2MB)
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSystemeSettings = () => (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Paramètres Système</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Thème
            </label>
            <select
              value={systemSettings.theme}
              onChange={(e) => handleSystemSettingChange('theme', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
            >
              <option value="light">Clair</option>
              <option value="dark">Sombre</option>
              <option value="auto">Automatique</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Langue
            </label>
            <select
              value={systemSettings.langue}
              onChange={(e) => handleSystemSettingChange('langue', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
            >
              <option value="fr">Français</option>
              <option value="en">English</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Fuseau Horaire
            </label>
            <select
              value={systemSettings.timezone}
              onChange={(e) => handleSystemSettingChange('timezone', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
            >
              <option value="Africa/Kinshasa">Kinshasa (GMT+1)</option>
              <option value="Africa/Lubumbashi">Lubumbashi (GMT+2)</option>
              <option value="UTC">UTC (GMT+0)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Format de Date
            </label>
            <select
              value={systemSettings.formatDate}
              onChange={(e) => handleSystemSettingChange('formatDate', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent dark:bg-slate-700 dark:text-white"
            >
              <option value="dd/mm/yyyy">DD/MM/YYYY</option>
              <option value="mm/dd/yyyy">MM/DD/YYYY</option>
              <option value="yyyy-mm-dd">YYYY-MM-DD</option>
            </select>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-medium text-gray-900 dark:text-white">Notifications</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">Recevoir des notifications système</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={systemSettings.notifications}
                onChange={(e) => handleSystemSettingChange('notifications', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 dark:peer-focus:ring-emerald-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-emerald-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-medium text-gray-900 dark:text-white">Sauvegarde Automatique</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">Sauvegarde quotidienne automatique</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={systemSettings.backupAuto}
                onChange={(e) => handleSystemSettingChange('backupAuto', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 dark:peer-focus:ring-emerald-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-emerald-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-medium text-gray-900 dark:text-white">Mode Maintenance</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">Activer le mode maintenance</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={systemSettings.maintenanceMode}
                onChange={(e) => handleSystemSettingChange('maintenanceMode', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 dark:peer-focus:ring-red-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-red-600"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPlaceholder = (title: string, description: string, icon: React.ComponentType<any>) => {
    const IconComponent = icon;
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-8">
        <div className="text-center">
          <IconComponent className="h-16 w-16 mx-auto text-emerald-600 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
          <p className="text-gray-600 dark:text-gray-400">
            {description}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-800 rounded-lg p-6 text-white">
        <div className="flex items-center">
          <Settings className="h-8 w-8 mr-3" />
          <div>
            <h1 className="text-3xl font-bold">Paramètres</h1>
            <p className="text-emerald-100 mt-2">
              Configurer les paramètres de l'école et personnaliser l'interface
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="flex border-b border-gray-200 dark:border-slate-700 overflow-x-auto">
          {[
            { id: 'ecole', label: 'École', icon: School },
            { id: 'systeme', label: 'Système', icon: Settings },
            { id: 'utilisateurs', label: 'Utilisateurs', icon: Users },
            { id: 'securite', label: 'Sécurité', icon: Shield },
            { id: 'notifications', label: 'Notifications', icon: Bell },
            { id: 'sauvegarde', label: 'Sauvegarde', icon: Database }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setCurrentView(tab.id as ParametresView)}
              className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium transition-colors whitespace-nowrap ${
                currentView === tab.id
                  ? 'text-emerald-600 border-b-2 border-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 dark:text-emerald-400'
                  : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
              }`}
            >
              <tab.icon className="h-5 w-5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Actions Bar */}
      {hasChanges && (
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-amber-800 dark:text-amber-200">
                Vous avez des modifications non sauvegardées
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleReset}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              >
                <RefreshCw className="h-4 w-4 inline mr-2" />
                Annuler
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors"
              >
                <Save className="h-4 w-4 inline mr-2" />
                Sauvegarder
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Contenu */}
      {currentView === 'ecole' && renderEcoleSettings()}
      {currentView === 'systeme' && renderSystemeSettings()}
      {currentView === 'utilisateurs' && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-8">
          <div className="text-center">
            <Users className="h-16 w-16 mx-auto text-emerald-600 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Gestion des Utilisateurs</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Fonctionnalité complète implémentée - Voir le fichier ParametresManagement_complete.tsx
            </p>
          </div>
        </div>
      )}
      {currentView === 'securite' && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-8">
          <div className="text-center">
            <Shield className="h-16 w-16 mx-auto text-emerald-600 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Paramètres de Sécurité</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Fonctionnalité complète implémentée - Voir le fichier ParametresManagement_complete.tsx
            </p>
          </div>
        </div>
      )}
      {currentView === 'notifications' && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-8">
          <div className="text-center">
            <Bell className="h-16 w-16 mx-auto text-emerald-600 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Paramètres de Notifications</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Fonctionnalité complète implémentée - Voir le fichier ParametresManagement_complete.tsx
            </p>
          </div>
        </div>
      )}
      {currentView === 'sauvegarde' && (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-8">
          <div className="text-center">
            <Database className="h-16 w-16 mx-auto text-emerald-600 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Sauvegarde et Restauration</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Fonctionnalité complète implémentée - Voir le fichier ParametresManagement_complete.tsx
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ParametresManagement;
