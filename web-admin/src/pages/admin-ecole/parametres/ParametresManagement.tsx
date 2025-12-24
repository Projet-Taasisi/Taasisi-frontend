import React, { useState, useMemo } from 'react';
import { 
  Settings, School, Users, Bell, Shield, Database, Save, RefreshCw, Plus, Edit, Trash2, Key, Lock, Mail, Download, Upload, Calendar, Clock, AlertTriangle,
  UserPlus, Search, Eye, Phone, CheckCircle, XCircle, UserCheck, UserX, Building2
} from 'lucide-react';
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
  telephone: string;
  role: 'admin' | 'directeur' | 'enseignant' | 'secretaire' | 'comptable' | 'surveillant';
  statut: 'actif' | 'inactif' | 'suspendu' | 'en_attente';
  dernierAcces: string | null;
  dateCreation: string;
  departement?: string;
}

interface UserFormData {
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  role: User['role'];
  departement: string;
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
      telephone: '+243 812 345 678',
      role: 'admin',
      statut: 'actif',
      dernierAcces: '2024-01-15T10:30:00',
      dateCreation: '2023-09-01T08:00:00',
      departement: 'Administration'
    },
    {
      id: '2',
      nom: 'Kabila',
      prenom: 'Marie',
      email: 'marie.kabila@ecole.cd',
      telephone: '+243 823 456 789',
      role: 'enseignant',
      statut: 'actif',
      dernierAcces: '2024-01-15T09:15:00',
      dateCreation: '2023-09-15T10:00:00',
      departement: 'Sciences'
    },
    {
      id: '3',
      nom: 'Tshisekedi',
      prenom: 'Paul',
      email: 'paul.tshisekedi@ecole.cd',
      telephone: '+243 834 567 890',
      role: 'secretaire',
      statut: 'inactif',
      dernierAcces: '2024-01-10T16:45:00',
      dateCreation: '2023-10-01T14:00:00',
      departement: 'Secrétariat'
    },
    {
      id: '4',
      nom: 'Lumumba',
      prenom: 'Patrick',
      email: 'patrick.lumumba@ecole.cd',
      telephone: '+243 845 678 901',
      role: 'comptable',
      statut: 'actif',
      dernierAcces: '2024-01-15T08:00:00',
      dateCreation: '2023-08-15T09:00:00',
      departement: 'Comptabilité'
    },
    {
      id: '5',
      nom: 'Kasavubu',
      prenom: 'Alice',
      email: 'alice.kasavubu@ecole.cd',
      telephone: '+243 867 890 123',
      role: 'directeur',
      statut: 'actif',
      dernierAcces: '2024-01-15T11:00:00',
      dateCreation: '2023-07-01T08:00:00',
      departement: 'Direction'
    },
    {
      id: '6',
      nom: 'Mobutu',
      prenom: 'Sarah',
      email: 'sarah.mobutu@ecole.cd',
      telephone: '+243 856 789 012',
      role: 'enseignant',
      statut: 'suspendu',
      dernierAcces: '2024-01-05T14:30:00',
      dateCreation: '2023-11-01T11:00:00',
      departement: 'Langues'
    }
  ]);

  // User management state
  const [userSearchTerm, setUserSearchTerm] = useState('');
  const [userFilterRole, setUserFilterRole] = useState<string>('all');
  const [userFilterStatus, setUserFilterStatus] = useState<string>('all');
  const [showUserModal, setShowUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [userFormData, setUserFormData] = useState<UserFormData>({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    role: 'enseignant',
    departement: ''
  });

  // User stats
  const userStats = useMemo(() => ({
    total: users.length,
    actifs: users.filter(u => u.statut === 'actif').length,
    inactifs: users.filter(u => u.statut === 'inactif').length,
    suspendus: users.filter(u => u.statut === 'suspendu').length,
    enAttente: users.filter(u => u.statut === 'en_attente').length
  }), [users]);

  // Filtered users
  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const matchesSearch = 
        user.nom.toLowerCase().includes(userSearchTerm.toLowerCase()) ||
        user.prenom.toLowerCase().includes(userSearchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(userSearchTerm.toLowerCase());
      const matchesRole = userFilterRole === 'all' || user.role === userFilterRole;
      const matchesStatus = userFilterStatus === 'all' || user.statut === userFilterStatus;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, userSearchTerm, userFilterRole, userFilterStatus]);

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
    setEditingUser(null);
    setUserFormData({
      nom: '',
      prenom: '',
      email: '',
      telephone: '',
      role: 'enseignant',
      departement: ''
    });
    setShowUserModal(true);
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setUserFormData({
      nom: user.nom,
      prenom: user.prenom,
      email: user.email,
      telephone: user.telephone,
      role: user.role,
      departement: user.departement || ''
    });
    setShowUserModal(true);
  };

  const handleSaveUser = () => {
    if (editingUser) {
      // Update existing user
      setUsers(prev => prev.map(u => 
        u.id === editingUser.id 
          ? { ...u, ...userFormData } 
          : u
      ));
    } else {
      // Add new user
      const newUser: User = {
        id: String(Date.now()),
        ...userFormData,
        statut: 'en_attente',
        dernierAcces: null,
        dateCreation: new Date().toISOString()
      };
      setUsers(prev => [...prev, newUser]);
    }
    setShowUserModal(false);
    setHasChanges(true);
  };

  const handleDeleteUser = (userId: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      setUsers(prev => prev.filter(user => user.id !== userId));
      setHasChanges(true);
    }
  };

  const handleToggleUserStatus = (user: User) => {
    const newStatus = user.statut === 'actif' ? 'inactif' : 'actif';
    setUsers(prev => prev.map(u => 
      u.id === user.id ? { ...u, statut: newStatus } : u
    ));
    setHasChanges(true);
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Jamais';
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const getStatutBadge = (statut: User['statut']) => {
    const config = {
      actif: { bg: 'bg-green-100', text: 'text-green-700', label: 'Actif' },
      inactif: { bg: 'bg-gray-100', text: 'text-gray-700', label: 'Inactif' },
      suspendu: { bg: 'bg-red-100', text: 'text-red-700', label: 'Suspendu' },
      en_attente: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'En attente' }
    };
    const { bg, text, label } = config[statut];
    return <span className={`px-2 py-1 text-xs font-medium rounded-full ${bg} ${text}`}>{label}</span>;
  };

  const getRoleBadge = (role: User['role']) => {
    const config = {
      admin: { bg: 'bg-purple-100', text: 'text-purple-700', label: 'Admin' },
      directeur: { bg: 'bg-indigo-100', text: 'text-indigo-700', label: 'Directeur' },
      enseignant: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'Enseignant' },
      secretaire: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'Secrétaire' },
      comptable: { bg: 'bg-emerald-100', text: 'text-emerald-700', label: 'Comptable' },
      surveillant: { bg: 'bg-orange-100', text: 'text-orange-700', label: 'Surveillant' }
    };
    const { bg, text, label } = config[role];
    return <span className={`px-2 py-1 text-xs font-medium rounded-full ${bg} ${text}`}>{label}</span>;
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
        <div className="space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{userStats.total}</p>
                  <p className="text-sm text-gray-500">Total</p>
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-600">{userStats.actifs}</p>
                  <p className="text-sm text-gray-500">Actifs</p>
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                  <XCircle className="w-5 h-5 text-gray-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-500">{userStats.inactifs}</p>
                  <p className="text-sm text-gray-500">Inactifs</p>
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <Lock className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-red-600">{userStats.suspendus}</p>
                  <p className="text-sm text-gray-500">Suspendus</p>
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-yellow-600">{userStats.enAttente}</p>
                  <p className="text-sm text-gray-500">En attente</p>
                </div>
              </div>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-gray-200 dark:border-slate-700">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher un utilisateur..."
                  value={userSearchTerm}
                  onChange={(e) => setUserSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 dark:bg-slate-700 dark:text-white"
                />
              </div>
              <select
                value={userFilterRole}
                onChange={(e) => setUserFilterRole(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 dark:bg-slate-700 dark:text-white"
              >
                <option value="all">Tous les rôles</option>
                <option value="admin">Admin</option>
                <option value="directeur">Directeur</option>
                <option value="enseignant">Enseignant</option>
                <option value="secretaire">Secrétaire</option>
                <option value="comptable">Comptable</option>
                <option value="surveillant">Surveillant</option>
              </select>
              <select
                value={userFilterStatus}
                onChange={(e) => setUserFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 dark:bg-slate-700 dark:text-white"
              >
                <option value="all">Tous les statuts</option>
                <option value="actif">Actif</option>
                <option value="inactif">Inactif</option>
                <option value="suspendu">Suspendu</option>
                <option value="en_attente">En attente</option>
              </select>
              <button
                onClick={handleAddUser}
                className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors flex items-center gap-2"
              >
                <UserPlus className="w-5 h-5" />
                Nouvel utilisateur
              </button>
            </div>
          </div>

          {/* Users Table */}
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 dark:bg-slate-700">
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900 dark:text-white">Utilisateur</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900 dark:text-white">Contact</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900 dark:text-white">Rôle</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900 dark:text-white">Statut</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900 dark:text-white">Dernier accès</th>
                    <th className="text-right px-6 py-4 text-sm font-semibold text-gray-900 dark:text-white">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-slate-700/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                            {user.prenom[0]}{user.nom[0]}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">{user.prenom} {user.nom}</p>
                            <p className="text-sm text-gray-500">{user.departement || 'Non assigné'}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <p className="text-sm text-gray-900 dark:text-white">{user.email}</p>
                          <p className="text-sm text-gray-500">{user.telephone}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">{getRoleBadge(user.role)}</td>
                      <td className="px-6 py-4">{getStatutBadge(user.statut)}</td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-500">{formatDate(user.dernierAcces)}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEditUser(user)}
                            className="p-2 rounded-lg hover:bg-yellow-100 text-yellow-600 transition-colors"
                            title="Modifier"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleToggleUserStatus(user)}
                            className={`p-2 rounded-lg transition-colors ${
                              user.statut === 'actif' 
                                ? 'hover:bg-red-100 text-red-600' 
                                : 'hover:bg-green-100 text-green-600'
                            }`}
                            title={user.statut === 'actif' ? 'Désactiver' : 'Activer'}
                          >
                            {user.statut === 'actif' ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
                          </button>
                          <button
                            onClick={() => handleDeleteUser(user.id)}
                            className="p-2 rounded-lg hover:bg-red-100 text-red-600 transition-colors"
                            title="Supprimer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filteredUsers.length === 0 && (
              <div className="p-12 text-center">
                <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Aucun utilisateur trouvé</p>
              </div>
            )}
          </div>

          {/* User Modal */}
          {showUserModal && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 max-w-lg w-full mx-4 shadow-xl">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                  {editingUser ? 'Modifier l\'utilisateur' : 'Nouvel utilisateur'}
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Nom</label>
                    <input
                      type="text"
                      value={userFormData.nom}
                      onChange={(e) => setUserFormData({ ...userFormData, nom: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 dark:bg-slate-700 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Prénom</label>
                    <input
                      type="text"
                      value={userFormData.prenom}
                      onChange={(e) => setUserFormData({ ...userFormData, prenom: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 dark:bg-slate-700 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
                    <input
                      type="email"
                      value={userFormData.email}
                      onChange={(e) => setUserFormData({ ...userFormData, email: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 dark:bg-slate-700 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Téléphone</label>
                    <input
                      type="tel"
                      value={userFormData.telephone}
                      onChange={(e) => setUserFormData({ ...userFormData, telephone: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 dark:bg-slate-700 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Rôle</label>
                    <select
                      value={userFormData.role}
                      onChange={(e) => setUserFormData({ ...userFormData, role: e.target.value as User['role'] })}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 dark:bg-slate-700 dark:text-white"
                    >
                      <option value="enseignant">Enseignant</option>
                      <option value="secretaire">Secrétaire</option>
                      <option value="comptable">Comptable</option>
                      <option value="surveillant">Surveillant</option>
                      <option value="directeur">Directeur</option>
                      <option value="admin">Administrateur</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Département</label>
                    <input
                      type="text"
                      value={userFormData.departement}
                      onChange={(e) => setUserFormData({ ...userFormData, departement: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 dark:bg-slate-700 dark:text-white"
                      placeholder="Ex: Sciences, Direction..."
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-3 mt-6">
                  <button
                    onClick={() => setShowUserModal(false)}
                    className="px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors"
                  >
                    Annuler
                  </button>
                  <button
                    onClick={handleSaveUser}
                    className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    {editingUser ? 'Enregistrer' : 'Créer'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      {currentView === 'securite' && (
        <div className="space-y-6">
          {/* Password Policy */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                <Key className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Politique de Mot de Passe</h3>
                <p className="text-sm text-gray-500">Configurez les exigences de sécurité des mots de passe</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700/50 rounded-xl">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">Mot de passe complexe requis</h4>
                  <p className="text-sm text-gray-500">Minimum 8 caractères, majuscules, chiffres et symboles</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={securitySettings.motDePasseComplexe}
                    onChange={(e) => handleSecuritySettingChange('motDePasseComplexe', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700/50 rounded-xl">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">Historique des connexions</h4>
                  <p className="text-sm text-gray-500">Enregistrer l'historique des connexions utilisateurs</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={securitySettings.historiqueConnexions}
                    onChange={(e) => handleSecuritySettingChange('historiqueConnexions', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Session Management */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Gestion des Sessions</h3>
                <p className="text-sm text-gray-500">Configurez les paramètres de session utilisateur</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Durée de session (minutes)
                </label>
                <input
                  type="number"
                  value={securitySettings.dureeSessionMinutes}
                  onChange={(e) => handleSecuritySettingChange('dureeSessionMinutes', parseInt(e.target.value))}
                  min="15"
                  max="480"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 dark:bg-slate-700 dark:text-white"
                />
                <p className="text-xs text-gray-500 mt-1">Entre 15 et 480 minutes</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Verrouillage compte (minutes)
                </label>
                <input
                  type="number"
                  value={securitySettings.verrouillageCompteMinutes}
                  onChange={(e) => handleSecuritySettingChange('verrouillageCompteMinutes', parseInt(e.target.value))}
                  min="5"
                  max="120"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 dark:bg-slate-700 dark:text-white"
                />
                <p className="text-xs text-gray-500 mt-1">Durée de verrouillage après échecs</p>
              </div>
            </div>
          </div>

          {/* Authentication */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Authentification</h3>
                <p className="text-sm text-gray-500">Options d'authentification avancées</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700/50 rounded-xl">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">Authentification à deux facteurs (2FA)</h4>
                  <p className="text-sm text-gray-500">Activer la vérification en deux étapes pour tous les utilisateurs</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={securitySettings.authentificationDouble}
                    onChange={(e) => handleSecuritySettingChange('authentificationDouble', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>
              
              <div className="p-4 bg-gray-50 dark:bg-slate-700/50 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white">Tentatives de connexion maximum</h4>
                    <p className="text-sm text-gray-500">Nombre de tentatives avant verrouillage du compte</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={securitySettings.tentativesConnexionMax}
                    onChange={(e) => handleSecuritySettingChange('tentativesConnexionMax', parseInt(e.target.value))}
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                  />
                  <span className="w-12 text-center font-bold text-emerald-600 text-lg">
                    {securitySettings.tentativesConnexionMax}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Security Status */}
          <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
                  <Shield className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Niveau de Sécurité: Bon</h3>
                  <p className="text-emerald-100 mt-1">
                    {securitySettings.motDePasseComplexe && securitySettings.authentificationDouble 
                      ? 'Configuration optimale activée' 
                      : 'Activez la 2FA pour une sécurité maximale'}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">
                  {securitySettings.motDePasseComplexe && securitySettings.authentificationDouble ? '100%' : 
                   securitySettings.motDePasseComplexe || securitySettings.authentificationDouble ? '75%' : '50%'}
                </div>
                <p className="text-sm text-emerald-100">Score de sécurité</p>
              </div>
            </div>
          </div>
        </div>
      )}
      {currentView === 'notifications' && (
        <div className="space-y-6">
          {/* Channels */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                <Bell className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Canaux de Notification</h3>
                <p className="text-sm text-gray-500">Choisissez comment recevoir les notifications</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700/50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Mail className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white">Notifications Email</h4>
                    <p className="text-xs text-gray-500">Recevoir par email</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationSettings.emailNotifications}
                    onChange={(e) => handleNotificationSettingChange('emailNotifications', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700/50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Phone className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white">Notifications SMS</h4>
                    <p className="text-xs text-gray-500">Recevoir par SMS</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationSettings.smsNotifications}
                    onChange={(e) => handleNotificationSettingChange('smsNotifications', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Notification Types */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Types de Notifications</h3>
                <p className="text-sm text-gray-500">Sélectionnez les notifications que vous souhaitez recevoir</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700/50 rounded-xl">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">Présences et Absences</h4>
                  <p className="text-xs text-gray-500">Alertes de présence des élèves</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationSettings.notificationsPresence}
                    onChange={(e) => handleNotificationSettingChange('notificationsPresence', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700/50 rounded-xl">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">Notes et Évaluations</h4>
                  <p className="text-xs text-gray-500">Nouvelles notes et bulletins disponibles</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationSettings.notificationsNotes}
                    onChange={(e) => handleNotificationSettingChange('notificationsNotes', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700/50 rounded-xl">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">Paiements</h4>
                  <p className="text-xs text-gray-500">Confirmations et rappels de paiement</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationSettings.notificationsPaiements}
                    onChange={(e) => handleNotificationSettingChange('notificationsPaiements', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700/50 rounded-xl">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">Rappels</h4>
                  <p className="text-xs text-gray-500">Événements et échéances importantes</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationSettings.notificationsRappels}
                    onChange={(e) => handleNotificationSettingChange('notificationsRappels', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Digest Frequency */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Résumé des Notifications</h3>
                <p className="text-sm text-gray-500">Fréquence de réception du digest</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { value: 'quotidien', label: 'Quotidien', desc: 'Chaque jour' },
                { value: 'hebdomadaire', label: 'Hebdomadaire', desc: 'Chaque semaine' },
                { value: 'mensuel', label: 'Mensuel', desc: 'Chaque mois' },
                { value: 'desactive', label: 'Désactivé', desc: 'Pas de résumé' }
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleNotificationSettingChange('frequenceDigest', option.value)}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${
                    notificationSettings.frequenceDigest === option.value
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                      : 'border-gray-200 dark:border-slate-600 hover:border-gray-300'
                  }`}
                >
                  <h4 className={`text-sm font-medium ${
                    notificationSettings.frequenceDigest === option.value
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-gray-900 dark:text-white'
                  }`}>{option.label}</h4>
                  <p className="text-xs text-gray-500 mt-1">{option.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Notification Summary */}
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
                  <Bell className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Configuration Active</h3>
                  <p className="text-blue-100 mt-1">
                    {notificationSettings.emailNotifications && notificationSettings.smsNotifications 
                      ? 'Email et SMS activés' 
                      : notificationSettings.emailNotifications 
                        ? 'Notifications par email uniquement'
                        : notificationSettings.smsNotifications
                          ? 'Notifications par SMS uniquement'
                          : 'Aucun canal activé'}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">
                  {[
                    notificationSettings.notificationsPresence,
                    notificationSettings.notificationsNotes,
                    notificationSettings.notificationsPaiements,
                    notificationSettings.notificationsRappels
                  ].filter(Boolean).length}/4
                </div>
                <p className="text-sm text-blue-100">Types actifs</p>
              </div>
            </div>
          </div>
        </div>
      )}
      {currentView === 'sauvegarde' && (
        <div className="space-y-6">
          {/* Auto Backup Settings */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                <Database className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Sauvegarde Automatique</h3>
                <p className="text-sm text-gray-500">Configurez les sauvegardes automatiques de vos données</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700/50 rounded-xl">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">Activer la sauvegarde automatique</h4>
                  <p className="text-xs text-gray-500">Sauvegarder automatiquement vos données</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={backupSettings.sauvegardeAuto}
                    onChange={(e) => handleBackupSettingChange('sauvegardeAuto', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700/50 rounded-xl">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">Sauvegarde dans le Cloud</h4>
                  <p className="text-xs text-gray-500">Stocker les sauvegardes sur un serveur distant</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={backupSettings.sauvegardeCloud}
                    onChange={(e) => handleBackupSettingChange('sauvegardeCloud', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Backup Schedule */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Planification</h3>
                <p className="text-sm text-gray-500">Définissez la fréquence et l'heure des sauvegardes</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Fréquence
                </label>
                <select
                  value={backupSettings.frequenceSauvegarde}
                  onChange={(e) => handleBackupSettingChange('frequenceSauvegarde', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 dark:bg-slate-700 dark:text-white"
                >
                  <option value="quotidien">Quotidien</option>
                  <option value="hebdomadaire">Hebdomadaire</option>
                  <option value="mensuel">Mensuel</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Heure de sauvegarde
                </label>
                <input
                  type="time"
                  value={backupSettings.heureSauvegarde}
                  onChange={(e) => handleBackupSettingChange('heureSauvegarde', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 dark:bg-slate-700 dark:text-white"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Conserver (jours)
                </label>
                <input
                  type="number"
                  value={backupSettings.conserverSauvegardes}
                  onChange={(e) => handleBackupSettingChange('conserverSauvegardes', parseInt(e.target.value))}
                  min="7"
                  max="365"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-emerald-500 dark:bg-slate-700 dark:text-white"
                />
              </div>
            </div>
          </div>

          {/* Manual Backup/Restore */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Download className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Actions Manuelles</h3>
                <p className="text-sm text-gray-500">Sauvegarder ou restaurer vos données maintenant</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={handleBackupNow}
                className="p-6 border-2 border-emerald-200 hover:border-emerald-400 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 hover:bg-emerald-100 transition-all group"
              >
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Download className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold text-emerald-700 dark:text-emerald-400">Sauvegarder maintenant</h4>
                    <p className="text-sm text-emerald-600/70">Créer une sauvegarde immédiate</p>
                  </div>
                </div>
              </button>
              
              <button
                onClick={handleRestoreBackup}
                className="p-6 border-2 border-orange-200 hover:border-orange-400 rounded-xl bg-orange-50 dark:bg-orange-900/20 hover:bg-orange-100 transition-all group"
              >
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Upload className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold text-orange-700 dark:text-orange-400">Restaurer une sauvegarde</h4>
                    <p className="text-sm text-orange-600/70">Récupérer des données archivées</p>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Backup History */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Historique des Sauvegardes</h3>
                  <p className="text-sm text-gray-500">Dernières sauvegardes effectuées</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              {[
                { date: backupSettings.derniereSauvegarde, type: 'Auto', size: '245 MB', status: 'success' },
                { date: '2024-01-14T02:00:00', type: 'Auto', size: '243 MB', status: 'success' },
                { date: '2024-01-13T02:00:00', type: 'Manuel', size: '240 MB', status: 'success' },
                { date: '2024-01-12T02:00:00', type: 'Auto', size: '238 MB', status: 'success' },
              ].map((backup, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700/50 rounded-xl">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      backup.status === 'success' ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      <CheckCircle className={`w-5 h-5 ${
                        backup.status === 'success' ? 'text-green-600' : 'text-red-600'
                      }`} />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {new Date(backup.date).toLocaleDateString('fr-FR', { 
                          day: 'numeric', 
                          month: 'long', 
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                      <p className="text-sm text-gray-500">Sauvegarde {backup.type} • {backup.size}</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 text-sm font-medium text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors">
                    Restaurer
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Backup Status */}
          <div className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
                  <Database className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">État des Sauvegardes</h3>
                  <p className="text-purple-100 mt-1">
                    Dernière sauvegarde: {new Date(backupSettings.derniereSauvegarde).toLocaleDateString('fr-FR', {
                      day: 'numeric',
                      month: 'long',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">
                  {backupSettings.sauvegardeAuto && backupSettings.sauvegardeCloud ? '✓' : '⚠'}
                </div>
                <p className="text-sm text-purple-100">
                  {backupSettings.sauvegardeAuto && backupSettings.sauvegardeCloud 
                    ? 'Protection optimale' 
                    : 'Configuration partielle'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ParametresManagement;
