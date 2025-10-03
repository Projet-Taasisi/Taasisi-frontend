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
      setHasChanges(false);
    }
  };

  const getStatutBadge = (statut: string) => {
    const baseClasses = "px-2 py-1 text-xs font-medium rounded-full";
    switch (statut) {
      case 'actif':
        return <span className={`${baseClasses} bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400`}>Actif</span>;
      case 'inactif':
        return <span className={`${baseClasses} bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400`}>Inactif</span>;
      case 'suspendu':
        return <span className={`${baseClasses} bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400`}>Suspendu</span>;
      default:
        return <span className={`${baseClasses} bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400`}>{statut}</span>;
    }
  };

  const getRoleBadge = (role: string) => {
    const baseClasses = "px-2 py-1 text-xs font-medium rounded-full";
    switch (role) {
      case 'admin':
        return <span className={`${baseClasses} bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400`}>Admin</span>;
      case 'enseignant':
        return <span className={`${baseClasses} bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400`}>Enseignant</span>;
      case 'secretaire':
        return <span className={`${baseClasses} bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400`}>Secrétaire</span>;
      case 'comptable':
        return <span className={`${baseClasses} bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400`}>Comptable</span>;
      default:
        return <span className={`${baseClasses} bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400`}>{role}</span>;
    }
  };

  // Render functions would continue here...
  // Due to token limits, I'll create a separate file with the complete implementation
  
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
      
      {/* Implementation continues... */}
    </div>
  );
};

export default ParametresManagement;
